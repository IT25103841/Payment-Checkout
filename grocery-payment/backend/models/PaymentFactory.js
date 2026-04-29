// ============================================================
// PaymentFactory.js - Factory Design Pattern
// OOP: POLYMORPHISM - returns correct Payment subclass
// ============================================================
const VisaPayment        = require('./VisaPayment');
const MasterCardPayment  = require('./MasterCardPayment');
const AmexPayment        = require('./AmexPayment');

class PaymentFactory {
    // Creates the correct Payment subclass based on card type
    static createPayment(cardType, paymentId, orderId, amount, card) {
        switch (cardType.toUpperCase()) {
            case 'VISA':        return new VisaPayment(paymentId, orderId, amount, card);
            case 'MASTERCARD':  return new MasterCardPayment(paymentId, orderId, amount, card);
            case 'AMEX':        return new AmexPayment(paymentId, orderId, amount, card);
            default: throw new Error(`Unsupported card type: ${cardType}`);
        }
    }
}

module.exports = PaymentFactory;
