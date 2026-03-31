package com.example.aitravel;

import com.example.aitravel.model.TravelRequest;
import com.example.aitravel.service.TravelService;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

import java.util.List;

public class TravelServiceTest {

    @Test
    void shouldCreateItinerary() {
        TravelService service = new TravelService();
        TravelRequest req = new TravelRequest("Paris", 3, List.of("culture", "food"));

        var resp = service.planItinerary(req);
        Assertions.assertEquals("Paris", resp.getDestination());
        Assertions.assertTrue(resp.getItinerary().size() >= 3, "Expected at least 3 itinerary items");
    }

    @Test
    void shouldReturnGoaItineraryForGoa() {
        TravelService service = new TravelService();
        TravelRequest req = new TravelRequest("goa", 1, List.of("food"));

        var resp = service.planItinerary(req);
        Assertions.assertEquals("goa", resp.getDestination());
        Assertions.assertTrue(resp.getItinerary().stream().anyMatch(item -> item.toLowerCase().contains("calangute")), "Expected Goa-specific calangute activity");
    }

    @Test
    void shouldReturnTirupatiItineraryForTirupati() {
        TravelService service = new TravelService();
        TravelRequest req = new TravelRequest("Tirupati", 1, List.of("culture"));

        var resp = service.planItinerary(req);
        Assertions.assertEquals("Tirupati", resp.getDestination());
        Assertions.assertTrue(resp.getItinerary().stream().anyMatch(item -> item.toLowerCase().contains("tirumala")), "Expected Tirupati-specific tirumala activity");
    }
}
