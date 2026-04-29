// ============================================================
// MasterCardPayment.js
// OOP: INHERITANCE (extends Payment) + POLYMORPHISM
// ============================================================
const Payment = require('./Payment');

class MasterCardPayment extends Payment {
    constructor(paymentId, orderId, amount, card) {
        super(paymentId, orderId, amount, card);
    }

    processPayment() {
        if (!this.isValid()) { this.status = 'FAILED'; return false; }
        console.log(`[MasterCard Gateway] Processing $${this.amount}`);
        this.status = 'SUCCESS';
        return true;
    }

    getPaymentType() { return 'MASTERCARD'; }

    // MasterCard charges 1.8% fee
    getTransactionFee() {
        return parseFloat((this.amount * 0.018).toFixed(2));
    }
}

module.exports = MasterCardPayment;
