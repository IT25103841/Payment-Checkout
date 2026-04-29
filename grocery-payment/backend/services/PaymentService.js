// ============================================================
// PaymentService.js - Payment processing + payments.txt storage
// ============================================================
const fs             = require('fs');
const path           = require('path');
const { v4: uuidv4 } = require('uuid');
const PaymentFactory = require('../models/PaymentFactory');

const DATA_DIR      = path.join(__dirname, '../data');
const PAYMENTS_FILE = path.join(DATA_DIR, 'payments.txt');

class PaymentService {

    constructor() {
        if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
        if (!fs.existsSync(PAYMENTS_FILE)) {
            fs.writeFileSync(PAYMENTS_FILE, '# paymentId|orderId|amount|type|maskedCard|status|timestamp\n', 'utf8');
        }
    }

    // Process payment using Polymorphism (PaymentFactory picks the subclass)
    processPayment(cardType, orderId, amount, card) {
        const paymentId = 'PAY-' + uuidv4().substring(0, 8).toUpperCase();

        // Polymorphism: factory returns correct subclass (Visa/MC/Amex)
        const payment = PaymentFactory.createPayment(cardType, paymentId, orderId, amount, card);

        // processPayment() calls the overridden method in subclass
        const success = payment.processPayment();

        // Save to payments.txt regardless of outcome
        fs.appendFileSync(PAYMENTS_FILE, payment.toFileString() + '\n', 'utf8');

        return {
            success,
            receipt: payment.generateReceipt(),
            transactionFee: payment.getTransactionFee()
        };
    }

    getAllPayments() {
        const lines = fs.readFileSync(PAYMENTS_FILE, 'utf8').split('\n');
        return lines
            .filter(l => l.trim() && !l.startsWith('#'))
            .map(l => {
                const p = l.split('|');
                if (p.length < 7) return null;
                return {
                    paymentId: p[0], orderId: p[1], amount: p[2],
                    type: p[3], maskedCard: p[4], status: p[5], timestamp: p[6]
                };
            })
            .filter(Boolean);
    }

    static generateOrderId() {
        return 'ORD-' + uuidv4().substring(0, 6).toUpperCase();
    }
}

module.exports = new PaymentService();
