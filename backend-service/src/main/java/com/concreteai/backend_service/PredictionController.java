package com.concreteai.backend_service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Crucial: This allows your Angular app to talk to this API!
public class PredictionController {

    // Pull the Python URL from application.properties
    @Value("${python.ml.service.url}")
    private String pythonUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @PostMapping("/predict-strength")
    public ResponseEntity<PredictionResponse> getPrediction(@RequestBody ConcreteRequest request) {
        
        try {
            // Forward the exact request to the Python FastAPI service
            ResponseEntity<PredictionResponse> pythonResponse = restTemplate.postForEntity(
                    pythonUrl, 
                    request, 
                    PredictionResponse.class
            );
            
            // Return the Python response back to the Angular frontend
            return ResponseEntity.ok(pythonResponse.getBody());
            
        } catch (Exception e) {
            // If the Python service is down or errors out, handle it gracefully
            PredictionResponse errorResponse = new PredictionResponse();
            errorResponse.setStatus("error: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
}