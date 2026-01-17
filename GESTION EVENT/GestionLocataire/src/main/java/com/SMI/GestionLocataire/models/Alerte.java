package com.SMI.GestionLocataire.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@Builder
public class Alerte {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String descriptionAlerte;
    private LocalDateTime dateAlerte;
    private String typeAlerte;
    private String mode;

    // autres propriétés et méthodes si nécessaire

    // Getters et Setters
    public Alerte() {
    }

    public Alerte(String descriptionAlerte, String typeAlerte, String mode, LocalDateTime dateAlerte) {
        this.descriptionAlerte = descriptionAlerte;
        this.typeAlerte = typeAlerte;
        this.mode = mode;
        this.dateAlerte = dateAlerte;
    }


}