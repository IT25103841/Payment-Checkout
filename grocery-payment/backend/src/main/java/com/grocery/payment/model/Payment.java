package com.grocery.payment.model;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

/**
 * Payment - Abstract base class
 * OOP: Abstraction + Inheritance base
 */
public abstract class Payment {

    protected String paymentId;
    protected String orderId;
    protected double amount;
    protected String status;
    protected String timestamp;
    protected String cardType;
    protected String maskedCard;
    protected String cardHolderName;

    public Payment(String paymentId, String orderId, double amount, Card card) {
        this.paymentId      = paymentId;
        this.orderId        = orderId;
        this.amount         = amount;
        this.status         = "PENDING";
        this.cardType       = card.getCardType();
        this.maskedCard     = card.getMaskedCardNumber();
        this.cardHolderName = card.getCardHolderName();
        this.timestamp      = LocalDateTime.now()
                              .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
    }

    // Abstract methods - subclasses must implement
    public abstract boolean processPayment();
    public abstract String  getPaymentType();
    public abstract double  getTransactionFee();

    // Shared method - inherited by all subclasses
    public String generateReceipt() {
        return String.format(
            "Payment ID: %s | Order: %s | Type: %s | Card: %s | " +
            "Amount: $%.2f | Fee: $%.2f | Total: $%.2f | Status: %s | Time: %s",
            paymentId, orderId, getPaymentType(), maskedCard,
            amount, getTransactionFee(), amount + getTransactionFee(), status, timestamp
        );
    }

    public String toFileString() {
        return String.join("|", paymentId, orderId,
                String.format("%.2f", amount), getPaymentType(),
                maskedCard, status, timestamp);
    }

    // Getters
    public String getPaymentId()    { return paymentId; }
    public String getOrderId()      { return orderId; }
    public double getAmount()       { return amount; }
    public String getStatus()       { return status; }
    public void   setStatus(String s) { this.status = s; }
    public String getTimestamp()    { return timestamp; }
    public String getMaskedCard()   { return maskedCard; }
    public String getCardHolderName() { return cardHolderName; }
}
