// ============================================================
// Card.js - Encapsulated Card Model
// OOP Concept: ENCAPSULATION (private-like fields via closures)
// Data stored in: data/cards.txt
// Format: cardId|cardType|cardHolderName|cardNumber|expiryMonth|expiryYear|cvv
// ============================================================

class Card {
    constructor(cardId, cardType, cardHolderName, cardNumber, expiryMonth, expiryYear, cvv) {
        // Private-like fields (Encapsulation)
        this._cardId       = cardId;
        this._cardType     = cardType;       // VISA, MASTERCARD, AMEX
        this._cardHolderName = cardHolderName;
        this._cardNumber   = cardNumber;
        this._expiryMonth  = expiryMonth;
        this._expiryYear   = expiryYear;
        this._cvv          = cvv;
    }

    // ---- Getters (Encapsulation) ----
    get cardId()         { return this._cardId; }
    get cardType()       { return this._cardType; }
    get cardHolderName() { return this._cardHolderName; }
    get cardNumber()     { return this._cardNumber; }
    get expiryMonth()    { return this._expiryMonth; }
    get expiryYear()     { return this._expiryYear; }
    get cvv()            { return this._cvv; }

    // ---- Setters (Encapsulation) ----
    set cardType(val)       { this._cardType = val; }
    set cardHolderName(val) { this._cardHolderName = val; }
    set expiryMonth(val)    { this._expiryMonth = val; }
    set expiryYear(val)     { this._expiryYear = val; }
    set cvv(val)            { this._cvv = val; }

    // ---- Utility Methods ----

    // Returns masked card number: **** **** **** 4242
    getMaskedNumber() {
        if (this._cardNumber && this._cardNumber.length >= 4) {
            return '**** **** **** ' + this._cardNumber.slice(-4);
        }
        return '**** **** **** ****';
    }

    getExpiryDate() {
        return `${this._expiryMonth}/${this._expiryYear}`;
    }

    // Serialize to file string (for txt storage)
    toFileString() {
        return [
            this._cardId, this._cardType, this._cardHolderName,
            this._cardNumber, this._expiryMonth, this._expiryYear, this._cvv
        ].join('|');
    }

    // Convert to safe JSON (no CVV for frontend)
    toSafeJSON() {
        return {
            cardId:        this._cardId,
            cardType:      this._cardType,
            cardHolderName: this._cardHolderName,
            maskedNumber:  this.getMaskedNumber(),
            expiryDate:    this.getExpiryDate(),
            expiryMonth:   this._expiryMonth,
            expiryYear:    this._expiryYear
        };
    }

    // Deserialize from file line (static factory method)
    static fromFileString(line) {
        if (!line || !line.trim()) return null;
        const parts = line.trim().split('|');
        if (parts.length !== 7) return null;
        return new Card(...parts);
    }
}

module.exports = Card;
