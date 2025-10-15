package com.felipereira10.FSRoute.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class Controller {
    @GetMapping("/health")
    public String health() {
        return "Backend Java online 🚀";
    }

    @GetMapping("/ai/suggest")
    public String getSuggestion() {
        RestTemplate restTemplate = new RestTemplate();
        String url = "http://localhost:8000/suggest-route";
        Map<String, String> req = Map.of("street", "Rua das Flores", "city", "São José");
        ResponseEntity<String> response = restTemplate.postForEntity(url, req, String.class);
        return response.getBody();
    }
}