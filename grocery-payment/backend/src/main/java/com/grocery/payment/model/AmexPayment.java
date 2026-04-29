package com.grocery.payment.model;

/**
 * AmexPayment - OOP: Inheritance + Polymorphism
 */
public class AmexPayment extends Payment {

    private static final double FEE_RATE = 0.025; // 2.5%

    public AmexPayment(String paymentId, String orderId, double amount, Card card) {
        super(paymentId, orderId, amount, card);
    }

    @Override
    public boolean processPayment() {
        if (orderId == null || amount <= 0) { this.status = "FAILED"; return false; }
        System.out.println("[AMEX] Processing $" + amount + " for order " + orderId);
        this.status = "SUCCESS";
        return true;
    }

    @Override
    public String getPaymentType() { return "AMEX"; }

    @Override
    public double getTransactionFee() {
        return Math.round(amount * FEE_RATE * 100.0) / 100.0;
    }
}
