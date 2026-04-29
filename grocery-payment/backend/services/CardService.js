// ============================================================
// CardService.js - Full CRUD operations on data/cards.txt
// CREATE: addCard()    READ: getAllCards(), getCardById()
// UPDATE: updateCard() DELETE: deleteCard()
// ============================================================
const fs   = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const Card = require('../models/Card');

const DATA_DIR   = path.join(__dirname, '../data');
const CARDS_FILE = path.join(DATA_DIR, 'cards.txt');

class CardService {

    constructor() {
        // Ensure data directory and cards.txt exist
        if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
        if (!fs.existsSync(CARDS_FILE)) {
            // Write sample cards on first run
            const sample = [
                'CARD001|VISA|John Smith|4111111111111111|12|26|123',
                'CARD002|MASTERCARD|Sarah Johnson|5500005555555559|08|25|456',
                'CARD003|AMEX|David Lee|378282246310005|03|27|7373'
            ].join('\n') + '\n';
            fs.writeFileSync(CARDS_FILE, sample, 'utf8');
            console.log('[CardService] Sample cards.txt created.');
        }
    }

    // ==================== READ ====================
    getAllCards() {
        const lines = fs.readFileSync(CARDS_FILE, 'utf8').split('\n');
        return lines
            .filter(l => l.trim() && !l.startsWith('#'))
            .map(l => Card.fromFileString(l))
            .filter(Boolean);
    }

    getCardById(cardId) {
        return this.getAllCards().find(c => c.cardId === cardId) || null;
    }

    // ==================== CREATE ====================
    addCard(cardData) {
        const all = this.getAllCards();

        // Check for duplicate card number
        if (all.some(c => c.cardNumber === cardData.cardNumber)) {
            return { success: false, message: 'Card number already exists.' };
        }

        const newCard = new Card(
            uuidv4().substring(0, 8).toUpperCase(),
            cardData.cardType,
            cardData.cardHolderName,
            cardData.cardNumber,
            cardData.expiryMonth,
            cardData.expiryYear,
            cardData.cvv
        );

        fs.appendFileSync(CARDS_FILE, newCard.toFileString() + '\n', 'utf8');
        console.log(`[CardService] Card added: ${newCard.cardId}`);
        return { success: true, message: 'Card added successfully!', card: newCard.toSafeJSON() };
    }

    // ==================== UPDATE ====================
    updateCard(cardId, cardData) {
        const all = this.getAllCards();
        const idx = all.findIndex(c => c.cardId === cardId);

        if (idx === -1) return { success: false, message: 'Card not found.' };

        all[idx] = new Card(
            cardId,
            cardData.cardType,
            cardData.cardHolderName,
            cardData.cardNumber,
            cardData.expiryMonth,
            cardData.expiryYear,
            cardData.cvv
        );

        this._writeAll(all);
        console.log(`[CardService] Card updated: ${cardId}`);
        return { success: true, message: 'Card updated successfully!' };
    }

    // ==================== DELETE ====================
    deleteCard(cardId) {
        const all    = this.getAllCards();
        const filtered = all.filter(c => c.cardId !== cardId);

        if (filtered.length === all.length) {
            return { success: false, message: 'Card not found.' };
        }

        this._writeAll(filtered);
        console.log(`[CardService] Card deleted: ${cardId}`);
        return { success: true, message: 'Card removed successfully.' };
    }

    // ---- Helper: rewrite entire file ----
    _writeAll(cards) {
        const content = cards.map(c => c.toFileString()).join('\n') + '\n';
        fs.writeFileSync(CARDS_FILE, content, 'utf8');
    }
}

module.exports = new CardService(); // Singleton
