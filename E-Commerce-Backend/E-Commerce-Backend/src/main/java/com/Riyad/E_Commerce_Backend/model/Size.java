package com.Riyad.E_Commerce_Backend.model;


public class Size {
    private String name;
    private int quantity;

    // Constructors
    public Size() {
    }

    public Size(int quantity, String name) {
        this.quantity = quantity;
        this.name = name;
    }

    public Size(String name, int quantity) {
        this.name = name;
        this.quantity = quantity;
    }

    // Getters and setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }
}
