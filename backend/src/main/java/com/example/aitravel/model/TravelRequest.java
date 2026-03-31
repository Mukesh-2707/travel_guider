package com.example.aitravel.model;

import java.util.List;

public class TravelRequest {
    private String destination;
    private int days;
    private List<String> preferences;
    private String departure;
    private String transportMode;
    private String budget;

    public TravelRequest() {}

    public TravelRequest(String destination, int days, List<String> preferences) {
        this.destination = destination;
        this.days = days;
        this.preferences = preferences;
    }

    public TravelRequest(String destination, int days, List<String> preferences, String departure, String transportMode, String budget) {
        this.destination = destination;
        this.days = days;
        this.preferences = preferences;
        this.departure = departure;
        this.transportMode = transportMode;
        this.budget = budget;
    }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public int getDays() { return days; }
    public void setDays(int days) { this.days = days; }

    public List<String> getPreferences() { return preferences; }
    public void setPreferences(List<String> preferences) { this.preferences = preferences; }

    public String getDeparture() { return departure; }
    public void setDeparture(String departure) { this.departure = departure; }

    public String getTransportMode() { return transportMode; }
    public void setTransportMode(String transportMode) { this.transportMode = transportMode; }

    public String getBudget() { return budget; }
    public void setBudget(String budget) { this.budget = budget; }
}
