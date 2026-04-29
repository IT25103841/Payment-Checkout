package com.grocery.payment.model;

/**
 * PaymentFactory - OOP: Factory Design Pattern + Polymorphism
 */
public class PaymentFactory {

    public static Payment createPayment(String cardType, String paymentId,
                                        String orderId, double amount, Card card) {
        return switch (cardType.toUpperCase().trim()) {
            case "VISA"       -> new VisaPayment(paymentId, orderId, amount, card);
            case "MASTERCARD" -> new MasterCardPayment(paymentId, orderId, amount, card);
            case "AMEX"       -> new AmexPayment(paymentId, orderId, amount, card);
            default -> throw new IllegalArgumentException("Unsupported card type: " + cardType);
        };
    }

    private PaymentFactory() {}
}
