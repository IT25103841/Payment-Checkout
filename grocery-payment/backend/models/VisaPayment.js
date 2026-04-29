// ============================================================
// VisaPayment.js
// OOP: INHERITANCE (extends Payment) + POLYMORPHISM (overrides methods)
// ============================================================
const Payment = require('./Payment');

class VisaPayment extends Payment {
    constructor(paymentId, orderId, amount, card) {
        super(paymentId, orderId, amount, card);   // Call parent constructor
    }

    // POLYMORPHISM - overrides abstract method
    processPayment() {
        if (!this.isValid()) {
            this.status = 'FAILED';
            return false;
        }
        console.log(`[VISA Gateway] Processing $${this.amount} for ${this.card.getMaskedNumber()}`);
        this.status = 'SUCCESS';
        console.log(`[VISA Gateway] Payment ${this.paymentId} authorized.`);
        return true;
    }

    // POLYMORPHISM - overrides abstract method
    getPaymentType() {
        return 'VISA';
    }

    // POLYMORPHISM - Visa charges 1.5% fee
    getTransactionFee() {
        return parseFloat((this.amount * 0.015).toFixed(2));
    }
}

module.exports = VisaPayment;
