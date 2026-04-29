package com.grocery.payment.controller;

import com.grocery.payment.model.Card;
import com.grocery.payment.service.CardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * CardController - REST API for card CRUD operations
 *
 * GET    /api/cards          → get all cards
 * GET    /api/cards/{id}     → get card by id
 * POST   /api/cards          → add new card
 * PUT    /api/cards/{id}     → update card
 * DELETE /api/cards/{id}     → delete card
 */
@RestController
@RequestMapping("/api/cards")
@CrossOrigin(origins = {"http://localhost:5500", "http://127.0.0.1:5500", "null"})
public class CardController {

    private final CardService cardService;

    public CardController(CardService cardService) {
        this.cardService = cardService;
    }

    // READ ALL
    @GetMapping
    public ResponseEntity<List<Card>> getAllCards() {
        return ResponseEntity.ok(cardService.getAllCards());
    }

    // READ ONE
    @GetMapping("/{id}")
    public ResponseEntity<?> getCard(@PathVariable String id) {
        Card card = cardService.getCardById(id);
        if (card == null)
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(card);
    }

    // CREATE
    @PostMapping
    public ResponseEntity<Map<String, Object>> addCard(@RequestBody Card card) {
        boolean success = cardService.addCard(card);
        if (success)
            return ResponseEntity.ok(Map.of("success", true, "message", "Card added successfully", "cardId", card.getCardId()));
        return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Card already exists or invalid data"));
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateCard(@PathVariable String id, @RequestBody Card card) {
        card.setCardId(id);
        boolean success = cardService.updateCard(card);
        if (success)
            return ResponseEntity.ok(Map.of("success", true, "message", "Card updated successfully"));
        return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Card not found"));
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteCard(@PathVariable String id) {
        boolean success = cardService.deleteCard(id);
        if (success)
            return ResponseEntity.ok(Map.of("success", true, "message", "Card deleted successfully"));
        return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Card not found"));
    }
}
