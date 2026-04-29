// ============================================================
// cardRoutes.js - REST API for Card CRUD
// GET    /api/cards          → get all cards
// GET    /api/cards/:id      → get card by ID
// POST   /api/cards          → add new card
// PUT    /api/cards/:id      → update card
// DELETE /api/cards/:id      → delete card
// ============================================================
const express     = require('express');
const router      = express.Router();
const cardService = require('../services/CardService');

// READ - Get all cards
router.get('/', (req, res) => {
    const cards = cardService.getAllCards().map(c => c.toSafeJSON());
    res.json({ success: true, cards });
});

// READ - Get card by ID
router.get('/:id', (req, res) => {
    const card = cardService.getCardById(req.params.id);
    if (!card) return res.status(404).json({ success: false, message: 'Card not found' });
    res.json({ success: true, card: card.toSafeJSON() });
});

// CREATE - Add new card
router.post('/', (req, res) => {
    const { cardType, cardHolderName, cardNumber, expiryMonth, expiryYear, cvv } = req.body;

    if (!cardType || !cardHolderName || !cardNumber || !expiryMonth || !expiryYear || !cvv) {
        return res.status(400).json({ success: false, message: 'All card fields are required.' });
    }

    const result = cardService.addCard({
        cardType: cardType.toUpperCase(),
        cardHolderName,
        cardNumber: cardNumber.replace(/\s/g, ''),
        expiryMonth,
        expiryYear,
        cvv
    });

    res.status(result.success ? 201 : 400).json(result);
});

// UPDATE - Update card
router.put('/:id', (req, res) => {
    const result = cardService.updateCard(req.params.id, req.body);
    res.status(result.success ? 200 : 404).json(result);
});

// DELETE - Delete card
router.delete('/:id', (req, res) => {
    const result = cardService.deleteCard(req.params.id);
    res.status(result.success ? 200 : 404).json(result);
});

module.exports = router;
