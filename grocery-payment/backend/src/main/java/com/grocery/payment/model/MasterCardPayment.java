package com.grocery.payment.model;

/**
 * MasterCardPayment - OOP: Inheritance + Polymorphism
 */
public class MasterCardPayment extends Payment {

    private static final double FEE_RATE = 0.018; // 1.8%

    public MasterCardPayment(String paymentId, String orderId, double amount, Card card) {
        super(paymentId, orderId, amount, card);
    }

    @Override
    public boolean processPayment() {
        if (orderId == null || amount <= 0) { this.status = "FAILED"; return false; }
        System.out.println("[MASTERCARD] Processing $" + amount + " for order " + orderId);
        this.status = "SUCCESS";
        return true;
    }

    @Override
    public String getPaymentType() { return "MASTERCARD"; }

    @Override
    public double getTransactionFee() {
        return Math.round(amount * FEE_RATE * 100.0) / 100.0;
    }
}
