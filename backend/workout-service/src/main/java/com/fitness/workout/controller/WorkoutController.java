package com.fitness.workout.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/workouts")
public class WorkoutController {

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of(
            "service", "workout-service",
            "status", "UP",
            "message", "Backend is running sucessfully"
        );
    }
}
