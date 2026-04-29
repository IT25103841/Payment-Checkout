// ============================================================
// AmexPayment.js
// OOP: INHERITANCE (extends Payment) + POLYMORPHISM
// ============================================================
const Payment = require('./Payment');

class AmexPayment extends Payment {
    constructor(paymentId, orderId, amount, card) {
        super(paymentId, orderId, amount, card);
    }

    processPayment() {
        if (!this.isValid()) { this.status = 'FAILED'; return false; }
        console.log(`[AMEX Gateway] Processing $${this.amount}`);
        this.status = 'SUCCESS';
        return true;
    }

    getPaymentType() { return 'AMEX'; }

    // Amex charges 2.5% fee
    getTransactionFee() {
        return parseFloat((this.amount * 0.025).toFixed(2));
    }
}

module.exports = AmexPayment;
