package com.SMI.GestionLocataire.controllers;

import com.SMI.GestionLocataire.Services.EvenementService;
import com.SMI.GestionLocataire.models.Evenement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/evenements")
public class EvenementController {

    @Autowired
    private EvenementService evenementService;

    @GetMapping("/liste")
    public ResponseEntity<List<Evenement>> getAllEvenements() {
        List<Evenement> evenements = evenementService.getAllEvenements();
        return ResponseEntity.ok().body(evenements);
    }


    @GetMapping("/{id}")
    public ResponseEntity<Evenement> getEvenementById(@PathVariable Long id) {
        Evenement evenement = evenementService.getEvenementById(id);
        return ResponseEntity.ok().body(evenement);
    }

    @PostMapping("/creer")
    public ResponseEntity<?> creerEvenement(@RequestBody Evenement evenement) {
        evenement.setStatutEvent("En cours");
        Evenement nouveauEvenement = evenementService.creerEvenement(evenement);
        // Appel de la méthode envoyerAlerteParEmail pour envoyer l'e-mail
        evenementService.envoyerAlerteParEmail(nouveauEvenement);
        return new ResponseEntity<>(HttpStatus.OK);
    }



    @PutMapping("/{id}")
    public ResponseEntity<Evenement> modifierEvenement(@PathVariable Long id, @RequestBody Evenement evenementDetails) {
        Evenement evenement = evenementService.modifierEvenement(id, evenementDetails);
        return new ResponseEntity<>(evenement, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> supprimerEvenement(@PathVariable Long id) {
        evenementService.supprimerEvenement(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/details")
    public ResponseEntity<Evenement> voirDetailEvent(@PathVariable Long id) {
        Evenement evenement = evenementService.voirDetailEvent(id);
        if (evenement != null) {
            return new ResponseEntity<>(evenement, HttpStatus.OK);
        } else
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @PutMapping("/{id}/terminer")
    public ResponseEntity<Evenement> marquerEvenementTermine(@PathVariable Long id) {
        Evenement evenementTermine = evenementService.marquerEvenementCommeTermine(id);
        return ResponseEntity.ok().body(evenementTermine);
    }
}
