package com.concreteai.backend_service;

import lombok.Data;

@Data
public class PredictionResponse {
    private String status;
    private double predicted_csMPa;
}