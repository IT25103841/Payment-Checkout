package com.grocery.payment.controller;

import com.grocery.payment.model.*;
import com.grocery.payment.service.CardService;
import com.grocery.payment.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

/**
 * PaymentController - REST API for payment processing
 *
 * POST /api/payment/process  → process a payment
 * GET  /api/payment/history  → get all past payments
 * GET  /api/payment/order-id → generate a new order ID
 */
@RestController
@RequestMapping("/api/payment")
@CrossOrigin(origins = {"http://localhost:5500", "http://127.0.0.1:5500", "null"})
public class PaymentController {

    private final PaymentService paymentService;
    private final CardService    cardService;

    public PaymentController(PaymentService paymentService, CardService cardService) {
        this.paymentService = paymentService;
        this.cardService    = cardService;
    }

    /**
     * POST /api/payment/process
     * Body: { orderId, amount, cardId (or full card details), saveCard }
     */
    @PostMapping("/process")
    public ResponseEntity<Map<String, Object>> processPayment(@RequestBody Map<String, Object> body) {
        try {
            String  orderId  = (String)  body.get("orderId");
            double  amount   = Double.parseDouble(body.get("amount").toString());
            boolean saveCard = Boolean.parseBoolean(body.getOrDefault("saveCard", "false").toString());

            Card card;
            String cardId = (String) body.get("cardId");

            if (cardId != null && !cardId.isEmpty()) {
                // Use saved card
                card = cardService.getCardById(cardId);
                if (card == null)
                    return ResponseEntity.badRequest()
                            .body(Map.of("success", false, "message", "Saved card not found"));
            } else {
                // Build card from request body
                card = new Card();
                card.setCardType(((String) body.get("cardType")).toUpperCase());
                card.setCardHolderName((String) body.get("cardHolderName"));
                card.setCardNumber(((String) body.get("cardNumber")).replaceAll("[\\s-]", ""));
                card.setExpiryMonth((String) body.get("expiryMonth"));
                card.setExpiryYear((String)  body.get("expiryYear"));
                card.setCvv((String) body.get("cvv"));

                // Save card if requested
                if (saveCard) cardService.addCard(card);
            }

            // Process payment (Polymorphism via Factory)
            Payment payment = paymentService.processPayment(card.getCardType(), orderId, amount, card);

            // Build response
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("success",         "SUCCESS".equals(payment.getStatus()));
            response.put("paymentId",       payment.getPaymentId());
            response.put("orderId",         payment.getOrderId());
            response.put("paymentType",     payment.getPaymentType());
            response.put("maskedCard",      payment.getMaskedCard());
            response.put("cardHolderName",  payment.getCardHolderName());
            response.put("amount",          payment.getAmount());
            response.put("transactionFee",  payment.getTransactionFee());
            response.put("totalCharged",    payment.getAmount() + payment.getTransactionFee());
            response.put("status",          payment.getStatus());
            response.put("timestamp",       payment.getTimestamp());

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("success", false, "message", "Error: " + e.getMessage()));
        }
    }

    // GET payment history
    @GetMapping("/history")
    public ResponseEntity<List<Map<String, String>>> getHistory() {
        return ResponseEntity.ok(paymentService.getAllPayments());
    }

    // GET new order ID
    @GetMapping("/order-id")
    public ResponseEntity<Map<String, String>> getOrderId() {
        return ResponseEntity.ok(Map.of("orderId", PaymentService.generateOrderId()));
    }
}
