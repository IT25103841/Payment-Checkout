package com.grocery.payment.model;

/**
 * VisaPayment - OOP: Inheritance + Polymorphism
 */
public class VisaPayment extends Payment {

    private static final double FEE_RATE = 0.015; // 1.5%

    public VisaPayment(String paymentId, String orderId, double amount, Card card) {
        super(paymentId, orderId, amount, card);
    }

    @Override
    public boolean processPayment() {
        if (orderId == null || amount <= 0) { this.status = "FAILED"; return false; }
        System.out.println("[VISA] Processing $" + amount + " for order " + orderId);
        this.status = "SUCCESS";
        return true;
    }

    @Override
    public String getPaymentType() { return "VISA"; }

    @Override
    public double getTransactionFee() {
        return Math.round(amount * FEE_RATE * 100.0) / 100.0;
    }
}
