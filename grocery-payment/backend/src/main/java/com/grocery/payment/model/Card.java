package com.grocery.payment.model;

import java.util.UUID;

/**
 * Card - Encapsulated model for payment card
 * OOP: Encapsulation - all fields private with getters/setters
 * File format: cardId|cardType|cardHolderName|cardNumber|expiryMonth|expiryYear|cvv
 */
public class Card {

    private String cardId;
    private String cardType;        // VISA, MASTERCARD, AMEX
    private String cardHolderName;
    private String cardNumber;
    private String expiryMonth;
    private String expiryYear;
    private String cvv;

    public Card() {
        this.cardId = UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }

    public Card(String cardId, String cardType, String cardHolderName,
                String cardNumber, String expiryMonth, String expiryYear, String cvv) {
        this.cardId = cardId;
        this.cardType = cardType;
        this.cardHolderName = cardHolderName;
        this.cardNumber = cardNumber;
        this.expiryMonth = expiryMonth;
        this.expiryYear = expiryYear;
        this.cvv = cvv;
    }

    // Getters & Setters
    public String getCardId()                        { return cardId; }
    public void   setCardId(String cardId)           { this.cardId = cardId; }
    public String getCardType()                      { return cardType; }
    public void   setCardType(String cardType)       { this.cardType = cardType; }
    public String getCardHolderName()                { return cardHolderName; }
    public void   setCardHolderName(String name)     { this.cardHolderName = name; }
    public String getCardNumber()                    { return cardNumber; }
    public void   setCardNumber(String cardNumber)   { this.cardNumber = cardNumber; }
    public String getExpiryMonth()                   { return expiryMonth; }
    public void   setExpiryMonth(String expiryMonth) { this.expiryMonth = expiryMonth; }
    public String getExpiryYear()                    { return expiryYear; }
    public void   setExpiryYear(String expiryYear)   { this.expiryYear = expiryYear; }
    public String getCvv()                           { return cvv; }
    public void   setCvv(String cvv)                 { this.cvv = cvv; }

    // Utility
    public String getMaskedCardNumber() {
        if (cardNumber != null && cardNumber.length() >= 4)
            return "**** **** **** " + cardNumber.substring(cardNumber.length() - 4);
        return "**** **** **** ****";
    }

    public String getExpiryDate() { return expiryMonth + "/" + expiryYear; }

    public String toFileString() {
        return String.join("|", cardId, cardType, cardHolderName,
                           cardNumber, expiryMonth, expiryYear, cvv);
    }

    public static Card fromFileString(String line) {
        if (line == null || line.trim().isEmpty() || line.startsWith("#")) return null;
        String[] p = line.trim().split("\\|");
        if (p.length != 7) return null;
        return new Card(p[0], p[1], p[2], p[3], p[4], p[5], p[6]);
    }
}
