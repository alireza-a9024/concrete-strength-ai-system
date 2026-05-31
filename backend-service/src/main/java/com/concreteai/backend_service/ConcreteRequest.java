package com.concreteai.backend_service;

import lombok.Data;

@Data // Lombok automatically generates getters, setters, and constructors!
public class ConcreteRequest {
    private double cement;
    private double slag;
    private double flyash;
    private double water;
    private double superplasticizer;
    private double coarseaggregate;
    private double fineaggregate;
    private int age;
}