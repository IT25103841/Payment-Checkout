// ============================================================
// paymentRoutes.js - REST API for Payments
// POST /api/payments/process  → process a payment
// GET  /api/payments          → get all payment records
// GET  /api/payments/order-id → generate a new order ID
// ============================================================
const express        = require('express');
const router         = express.Router();
const paymentService = require('../services/PaymentService');
const cardService    = require('../services/CardService');

// Generate a new Order ID
router.get('/order-id', (req, res) => {
    res.json({ orderId: paymentService.constructor.generateOrderId() });
});

// Get all payment records
router.get('/', (req, res) => {
    res.json({ success: true, payments: paymentService.getAllPayments() });
});

// Process a payment
router.post('/process', (req, res) => {
    const { cardId, cardData, orderId, amount } = req.body;

    if (!orderId || !amount) {
        return res.status(400).json({ success: false, message: 'orderId and amount are required.' });
    }

    let card;

    // Use saved card or new card
    if (cardId) {
        card = cardService.getCardById(cardId);
        if (!card) return res.status(404).json({ success: false, message: 'Saved card not found.' });
    } else if (cardData) {
        // Build a temporary Card object from submitted data
        const Card = require('../models/Card');
        card = new Card(
            'TEMP', cardData.cardType, cardData.cardHolderName,
            cardData.cardNumber.replace(/\s/g, ''),
            cardData.expiryMonth, cardData.expiryYear, cardData.cvv
        );

        // Save card if requested
        if (cardData.saveCard) {
            cardService.addCard({ ...cardData, cardNumber: cardData.cardNumber.replace(/\s/g, '') });
        }
    } else {
        return res.status(400).json({ success: false, message: 'Card information is required.' });
    }

    const result = paymentService.processPayment(card.cardType, orderId, parseFloat(amount), card);
    res.json(result);
});

module.exports = router;
