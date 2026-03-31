package com.example.aitravel.service;

import com.example.aitravel.model.TravelRequest;
import com.example.aitravel.model.TravelResponse;
import com.example.aitravel.model.TravelResponse.BudgetBreakdown;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class TravelService {
    public TravelResponse planItinerary(TravelRequest request) {
        String destination = request.getDestination() == null || request.getDestination().isBlank() ? "Unknown" : request.getDestination().trim();
        String departure = request.getDeparture() == null || request.getDeparture().isBlank() ? "Current City" : request.getDeparture().trim();
        String transportMode = request.getTransportMode() == null || request.getTransportMode().isBlank() ? "flight" : request.getTransportMode().trim().toLowerCase();
        String budget = request.getBudget() == null || request.getBudget().isBlank() ? "Standard" : request.getBudget().trim();

        List<String> itinerary = new ArrayList<>();
        int days = Math.max(1, request.getDays());

        for (int i = 1; i <= days; i++) {
            itinerary.addAll(buildDailyItinerary(destination, i, request.getPreferences()));
        }

        int price = priceByTransport(transportMode, days);
        List<String> booking = new ArrayList<>();
        booking.add(String.format("%s from %s to %s (₹ %d, %s)", capitalize(transportMode), departure, destination, price, budget));
        booking.add("Includes seat reservation, baggage and standard tax as per current IN-rail rules.");

        BudgetBreakdown breakdown = calculateBudgetBreakdown(transportMode, budget, days, request.getPreferences(), destination);

        return new TravelResponse(destination, itinerary, booking, price, breakdown);
    }

    private List<String> buildDailyItinerary(String destination, int day, List<String> preferences) {
        List<String> items = new ArrayList<>();
        String normalized = destination.toLowerCase();

        if (normalized.contains("goa")) {
            items.add(String.format("Day %d: Morning beach walk at Calangute", day));
            items.add(String.format("Day %d: Lunch on Goan seafood at a beach shack", day));
            items.add(String.format("Day %d: Sunset cruise on Mandovi River", day));
            return items;
        }

        if (normalized.contains("tirupati")) {
            items.add(String.format("Day %d: Temple darshan at Tirumala", day));
            items.add(String.format("Day %d: Visit Chandragiri Fort", day));
            items.add(String.format("Day %d: Enjoy ecosystem walk around Papavinasam", day));
            return items;
        }

        if (normalized.contains("paris")) {
            items.add(String.format("Day %d: Tour Eiffel Tower and Seine river cruise", day));
            items.add(String.format("Day %d: Louvre museum and cafe lunch", day));
            items.add(String.format("Day %d: Dinner in Montmartre", day));
            return items;
        }

        // fallback generic planner by preference
        String activity = guessBasedOnPreference(preferences, day);
        items.add(String.format("Day %d: Explore %s", day, destination));
        items.add(String.format("Day %d: %s", day, variationForDestination(destination, day)));
        items.add(String.format("Day %d: %s", day, activity));
        items.add(String.format("Day %d: Evening rest at local spot", day));
        return items;
    }

    private String guessBasedOnPreference(List<String> preferences, int day) {
        if (preferences != null && preferences.contains("culture")) {
            return "visit local museums and historical sites";
        }
        if (preferences != null && preferences.contains("food")) {
            return "try famous local cuisine";
        }
        if (preferences != null && preferences.contains("adventure")) {
            return "go on a guided hiking or water sport";
        }

        return switch (day % 4) {
            case 0 -> "discover the city center and relax";
            case 1 -> "take a scenic day trip";
            case 2 -> "join a local walking tour";
            default -> "enjoy a sunset viewpoint and cafe";
        };
    }

    private int priceByTransport(String transportMode, int days) {
        return switch (transportMode) {
            case "train" -> 2500 * days;
            case "bus" -> 1200 * days;
            default -> 9500 * days; // flight
        };
    }

    private String capitalize(String value) {
        if (value == null || value.isBlank()) return "Unknown";
        return value.substring(0, 1).toUpperCase() + value.substring(1).toLowerCase();
    }

    private String variationForDestination(String destination, int day) {
        int seed = Math.abs((destination + day).hashCode());
        String[] phrases = {
            "capture vibrant local markets",
            "explore hidden heritage lanes",
            "meet local artisans and creators",
            "try a chef-recommended dish",
            "relax at a scenic viewpoint"
        };
        return phrases[seed % phrases.length];
    }

    private BudgetBreakdown calculateBudgetBreakdown(String transportMode, String budgetLevel, int days, List<String> preferences, String destination) {
        int transport = priceByTransport(transportMode, days);

        double multiplier = switch (budgetLevel.toLowerCase()) {
            case "premium" -> 2.0;
            case "budget" -> 0.7;
            default -> 1.0; // standard
        };

        int accommodation = (int) (3000 * days * multiplier); // base 3000 INR per day
        int food = (int) (1500 * days * multiplier); // base 1500 INR per day
        int activities = (int) (1000 * days * multiplier); // base 1000 INR per day

        // Adjust for preferences
        if (preferences != null) {
            if (preferences.contains("food")) food = (int) (food * 1.5);
            if (preferences.contains("adventure")) activities = (int) (activities * 1.8);
            if (preferences.contains("culture")) activities = (int) (activities * 1.3);
        }

        // Adjust for destination (e.g., Goa might be more expensive)
        if (destination.toLowerCase().contains("goa") || destination.toLowerCase().contains("paris")) {
            accommodation = (int) (accommodation * 1.2);
            food = (int) (food * 1.1);
        }

        int miscellaneous = (int) (500 * days * multiplier); // tips, local transport, etc.

        return new BudgetBreakdown(transport, accommodation, food, activities, miscellaneous);
    }
}
