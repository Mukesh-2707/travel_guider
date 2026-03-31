package com.example.aitravel.model;

import java.util.List;

public class TravelResponse {
    private String destination;
    private List<String> itinerary;
    private List<String> booking;
    private int estimatedCostINR;
    private BudgetBreakdown budgetBreakdown;

    public TravelResponse() {}

    public TravelResponse(String destination, List<String> itinerary) {
        this.destination = destination;
        this.itinerary = itinerary;
    }

    public TravelResponse(String destination, List<String> itinerary, List<String> booking, int estimatedCostINR) {
        this.destination = destination;
        this.itinerary = itinerary;
        this.booking = booking;
        this.estimatedCostINR = estimatedCostINR;
    }

    public TravelResponse(String destination, List<String> itinerary, List<String> booking, int estimatedCostINR, BudgetBreakdown budgetBreakdown) {
        this.destination = destination;
        this.itinerary = itinerary;
        this.booking = booking;
        this.estimatedCostINR = estimatedCostINR;
        this.budgetBreakdown = budgetBreakdown;
    }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public List<String> getItinerary() { return itinerary; }
    public void setItinerary(List<String> itinerary) { this.itinerary = itinerary; }

    public List<String> getBooking() { return booking; }
    public void setBooking(List<String> booking) { this.booking = booking; }

    public int getEstimatedCostINR() { return estimatedCostINR; }
    public void setEstimatedCostINR(int estimatedCostINR) { this.estimatedCostINR = estimatedCostINR; }

    public BudgetBreakdown getBudgetBreakdown() { return budgetBreakdown; }
    public void setBudgetBreakdown(BudgetBreakdown budgetBreakdown) { this.budgetBreakdown = budgetBreakdown; }

    public static class BudgetBreakdown {
        private int transport;
        private int accommodation;
        private int food;
        private int activities;
        private int miscellaneous;
        private int total;

        public BudgetBreakdown() {}

        public BudgetBreakdown(int transport, int accommodation, int food, int activities, int miscellaneous) {
            this.transport = transport;
            this.accommodation = accommodation;
            this.food = food;
            this.activities = activities;
            this.miscellaneous = miscellaneous;
            this.total = transport + accommodation + food + activities + miscellaneous;
        }

        // getters and setters
        public int getTransport() { return transport; }
        public void setTransport(int transport) { this.transport = transport; }

        public int getAccommodation() { return accommodation; }
        public void setAccommodation(int accommodation) { this.accommodation = accommodation; }

        public int getFood() { return food; }
        public void setFood(int food) { this.food = food; }

        public int getActivities() { return activities; }
        public void setActivities(int activities) { this.activities = activities; }

        public int getMiscellaneous() { return miscellaneous; }
        public void setMiscellaneous(int miscellaneous) { this.miscellaneous = miscellaneous; }

        public int getTotal() { return total; }
        public void setTotal(int total) { this.total = total; }
    }
}
