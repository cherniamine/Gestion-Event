package com.SMI.GestionLocataire.controllers;

import com.SMI.GestionLocataire.Services.CalendrierService;
import com.SMI.GestionLocataire.Services.EvenementService;
import com.SMI.GestionLocataire.models.Evenement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/calendrier")
public class CalendrierController {

    private final CalendrierService calendrierService;
    private final EvenementService evenementService;

    @Autowired
    public CalendrierController(CalendrierService calendrierService, EvenementService evenementService) {
        this.calendrierService = calendrierService;
        this.evenementService = evenementService;
    }
    @GetMapping("/afficherCalendrier")
    public List<Evenement> afficherCalendrier() {
        return calendrierService.afficherCalendrier();
    }

    @GetMapping("/afficheDetailEvenement/{id}")
    public Evenement afficheDetailEvenement(@PathVariable Long id) {
        return calendrierService.afficheDetailEvenement(id);
    }


    @PostMapping("/reporterAutomatique/{id}")
    public void reporterAutomatique(@PathVariable Long id) {
        calendrierService.reporterAutomatique(id);
    }

    @PostMapping(value ="/ajouterEvenement", consumes = MediaType.APPLICATION_FORM_URLENCODED_VALUE)
    public ResponseEntity<String> ajouterEvenement(@RequestBody Evenement evenement) {
        // Ajouter l'événement dans votre système
        Evenement createdEvenement = evenementService.creerEvenement(evenement); // Appel de la méthode creerEvenement
        if (createdEvenement != null) {
            // Si la création de l'événement est réussie, synchroniser avec le calendrier
            boolean syncSuccess = calendrierService.synchroniserCalendrier();
            if (syncSuccess) {
                return ResponseEntity.ok().body("Événement ajouté avec succès et synchronisé avec le calendrier");
            } else {
                return ResponseEntity.badRequest().body("Échec de la synchronisation avec le calendrier");
            }
        } else {
            return ResponseEntity.badRequest().body("Échec de l'ajout de l'événement dans votre système");
        }
    }


}