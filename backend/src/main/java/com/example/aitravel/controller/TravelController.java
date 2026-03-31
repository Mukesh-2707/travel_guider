package com.example.aitravel.controller;

import com.example.aitravel.model.TravelRequest;
import com.example.aitravel.model.TravelResponse;
import com.example.aitravel.service.TravelService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/travel")
@CrossOrigin(origins = "*")
public class TravelController {
    private final TravelService travelService;

    public TravelController(TravelService travelService) {
        this.travelService = travelService;
    }

    @PostMapping("/plan")
    public ResponseEntity<TravelResponse> plan(@RequestBody TravelRequest request) {
        TravelResponse response = travelService.planItinerary(request);
        return ResponseEntity.ok(response);
    }
}
