package com.grocery.payment.service;

import com.grocery.payment.model.Card;
import org.springframework.stereotype.Service;

import java.io.*;
import java.nio.file.*;
import java.util.*;

/**
 * CardService - Full CRUD using file I/O (cards.txt)
 * CREATE: addCard()
 * READ:   getAllCards(), getCardById()
 * UPDATE: updateCard()
 * DELETE: deleteCard()
 */
@Service
public class CardService {

    private static final String DATA_DIR   = "data";
    private static final String CARDS_FILE = DATA_DIR + File.separator + "cards.txt";

    public CardService() {
        initFile();
    }

    private void initFile() {
        try {
            Files.createDirectories(Paths.get(DATA_DIR));
            File f = new File(CARDS_FILE);
            if (!f.exists()) {
                f.createNewFile();
                // Sample data
                try (BufferedWriter w = new BufferedWriter(new FileWriter(f, true))) {
                    w.write("CARD001|VISA|John Smith|4111111111111111|12|26|123"); w.newLine();
                    w.write("CARD002|MASTERCARD|Sarah Johnson|5500005555555559|08|25|456"); w.newLine();
                    w.write("CARD003|AMEX|David Lee|378282246310005|03|27|7373"); w.newLine();
                }
            }
        } catch (IOException e) {
            System.err.println("Init error: " + e.getMessage());
        }
    }

    // ---- CREATE ----
    public boolean addCard(Card card) {
        if (card == null) return false;
        if (card.getCardId() == null || card.getCardId().isEmpty())
            card.setCardId(UUID.randomUUID().toString().substring(0, 8).toUpperCase());

        for (Card c : getAllCards())
            if (c.getCardNumber().equals(card.getCardNumber())) return false;

        try (BufferedWriter w = new BufferedWriter(new FileWriter(CARDS_FILE, true))) {
            w.write(card.toFileString()); w.newLine();
            return true;
        } catch (IOException e) { return false; }
    }

    // ---- READ ALL ----
    public List<Card> getAllCards() {
        List<Card> list = new ArrayList<>();
        try (BufferedReader r = new BufferedReader(new FileReader(CARDS_FILE))) {
            String line;
            while ((line = r.readLine()) != null) {
                Card c = Card.fromFileString(line);
                if (c != null) list.add(c);
            }
        } catch (IOException e) { /* empty */ }
        return list;
    }

    // ---- READ ONE ----
    public Card getCardById(String cardId) {
        return getAllCards().stream()
                .filter(c -> c.getCardId().equalsIgnoreCase(cardId))
                .findFirst().orElse(null);
    }

    // ---- UPDATE ----
    public boolean updateCard(Card updated) {
        List<Card> all = getAllCards();
        boolean found = false;
        for (int i = 0; i < all.size(); i++) {
            if (all.get(i).getCardId().equalsIgnoreCase(updated.getCardId())) {
                all.set(i, updated); found = true; break;
            }
        }
        return found && writeAll(all);
    }

    // ---- DELETE ----
    public boolean deleteCard(String cardId) {
        List<Card> all = getAllCards();
        boolean removed = all.removeIf(c -> c.getCardId().equalsIgnoreCase(cardId));
        return removed && writeAll(all);
    }

    private boolean writeAll(List<Card> cards) {
        try (BufferedWriter w = new BufferedWriter(new FileWriter(CARDS_FILE, false))) {
            for (Card c : cards) { w.write(c.toFileString()); w.newLine(); }
            return true;
        } catch (IOException e) { return false; }
    }
}
