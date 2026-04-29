package com.grocery.payment.service;

import com.grocery.payment.model.*;
import org.springframework.stereotype.Service;

import java.io.*;
import java.nio.file.*;
import java.util.*;

/**
 * PaymentService - Processes payments and saves to payments.txt
 */
@Service
public class PaymentService {

    private static final String DATA_DIR      = "data";
    private static final String PAYMENTS_FILE = DATA_DIR + File.separator + "payments.txt";

    public PaymentService() {
        try {
            Files.createDirectories(Paths.get(DATA_DIR));
            File f = new File(PAYMENTS_FILE);
            if (!f.exists()) f.createNewFile();
        } catch (IOException e) { System.err.println("Init: " + e.getMessage()); }
    }

    public Payment processPayment(String cardType, String orderId, double amount, Card card) {
        String paymentId = "PAY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        // Polymorphism: factory picks correct subclass
        Payment payment = PaymentFactory.createPayment(cardType, paymentId, orderId, amount, card);
        payment.processPayment();

        // Save to file
        try (BufferedWriter w = new BufferedWriter(new FileWriter(PAYMENTS_FILE, true))) {
            w.write(payment.toFileString()); w.newLine();
        } catch (IOException e) { System.err.println("Save error: " + e.getMessage()); }

        System.out.println(payment.generateReceipt());
        return payment;
    }

    public List<Map<String, String>> getAllPayments() {
        List<Map<String, String>> list = new ArrayList<>();
        try (BufferedReader r = new BufferedReader(new FileReader(PAYMENTS_FILE))) {
            String line;
            while ((line = r.readLine()) != null) {
                if (line.trim().isEmpty() || line.startsWith("#")) continue;
                String[] p = line.split("\\|");
                if (p.length == 7) {
                    Map<String, String> m = new LinkedHashMap<>();
                    m.put("paymentId",  p[0]); m.put("orderId",  p[1]);
                    m.put("amount",     p[2]); m.put("cardType", p[3]);
                    m.put("maskedCard", p[4]); m.put("status",   p[5]);
                    m.put("timestamp",  p[6]);
                    list.add(m);
                }
            }
        } catch (IOException e) { /* empty */ }
        return list;
    }

    public static String generateOrderId() {
        return "ORD-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
    }
}
