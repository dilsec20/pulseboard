package com.acdyon.pulseboardhome;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Pulseboard Home — Spring Boot application entry point.
 * Serves the static home page from src/main/resources/static/.
 */
@SpringBootApplication
public class PulseboardHomeApplication {

    public static void main(String[] args) {
        SpringApplication.run(PulseboardHomeApplication.class, args);
    }
}
