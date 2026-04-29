// ============================================================
// Payment.js - Abstract Base Class
// OOP Concepts: ABSTRACTION, INHERITANCE
// Subclasses: VisaPayment, MasterCardPayment, AmexPayment
// ============================================================

class Payment {
    constructor(paymentId, orderId, amount, card) {
        if (new.target === Payment) {
            throw new Error('Payment is abstract and cannot be instantiated directly.');
        }
        this.paymentId = paymentId;
        this.orderId   = orderId;
        this.amount    = amount;
        this.card      = card;
        this.status    = 'PENDING';
        this.timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    }

    // ---- Abstract Methods (must be overridden by subclasses) ----
    processPayment() {
        throw new Error('processPayment() must be implemented by subclass');
    }

    getPaymentType() {
        throw new Error('getPaymentType() must be implemented by subclass');
    }

    getTransactionFee() {
        throw new Error('getTransactionFee() must be implemented by subclass');
    }

    // ---- Concrete Methods (shared by all subclasses) ----
    isValid() {
        return this.paymentId && this.orderId && this.amount > 0 && this.card;
    }

    generateReceipt() {
        const fee   = this.getTransactionFee();
        const total = (this.amount + fee).toFixed(2);
        return {
            paymentId:       this.paymentId,
            orderId:         this.orderId,
            paymentType:     this.getPaymentType(),
            maskedCard:      this.card ? this.card.getMaskedNumber() : 'N/A',
            cardHolder:      this.card ? this.card.cardHolderName   : 'N/A',
            subtotal:        this.amount.toFixed(2),
            transactionFee:  fee.toFixed(2),
            totalCharged:    total,
            status:          this.status,
            timestamp:       this.timestamp
        };
    }

    // Serialize to file string for payments.txt
    toFileString() {
        return [
            this.paymentId,
            this.orderId,
            this.amount.toFixed(2),
            this.getPaymentType(),
            this.card ? this.card.getMaskedNumber() : 'N/A',
            this.status,
            this.timestamp
        ].join('|');
    }
}

module.exports = Payment;
