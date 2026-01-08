package com.jet.ecommerce.model;

import javax.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Jet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(length = 1000)
    private String description;

    private Double price;

    private String imageUrl;

    // Additional specs for "details"
    private String category; // e.g., Light Jet, Mid-size, Heavy
    private String maxSpeed; // e.g., "Mach 0.90"
    private String range; // e.g., "7,700 nm"
    private Integer seatingCapacity; // Seat capacity
}
