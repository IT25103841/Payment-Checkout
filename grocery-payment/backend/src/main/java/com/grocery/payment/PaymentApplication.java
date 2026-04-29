package com.grocery.payment;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PaymentApplication {
    public static void main(String[] args) {
        SpringApplication.run(PaymentApplication.class, args);
        System.out.println("\n✅ Payment Backend Running at: http://localhost:8080");
        System.out.println("📂 API Base URL: http://localhost:8080/api\n");
    }
}
