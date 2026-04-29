package com.grocery.payment.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;

/**
 * CorsConfig - Allows the frontend (port 5500) to call backend (port 8080)
 * This is required when frontend and backend run on different ports
 */
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(
                    "http://localhost:5500",   // VS Code Live Server
                    "http://127.0.0.1:5500",
                    "http://localhost:3000",
                    "null"                      // file:// protocol
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(false);
    }
}
