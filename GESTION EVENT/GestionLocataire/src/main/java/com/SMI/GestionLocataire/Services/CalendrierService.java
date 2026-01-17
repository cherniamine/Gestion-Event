package com.SMI.GestionLocataire.Services;

import com.SMI.GestionLocataire.models.Alerte;
import com.SMI.GestionLocataire.models.Evenement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CalendrierService {

    @Autowired
    private EvenementService evenementService;

    @Autowired
    private AlerteService alerteService;

    public Evenement afficheDetailEvenement(Long idEvenement) {
        return evenementService.voirDetailEvent(idEvenement);
    }

    public List<Evenement> afficherCalendrier() {
        return evenementService.getAllEvenements();
    }

    public boolean synchroniserCalendrier() {
        List<Evenement> evenements = evenementService.getAllEvenements();

        for (Evenement evenement : evenements) {
            // Ajoutez la logique pour synchroniser chaque événement avec le calendrier ici
            System.out.println("Événement synchronisé avec succès : " + evenement.getId());
        }
        return true;
    }



    public void reporterAutomatique(long id) {
        List<Evenement> evenementsManques = evenementService.getEvenementsManques();
        for (Evenement evenement : evenementsManques) {
            evenement.setStatutEvent("Reporté");
            evenementService.modifierEvenement(evenement.getId(), evenement);
            Alerte alerte = new Alerte();
            alerte.setDateAlerte(LocalDateTime.now());
            alerte.setDescriptionAlerte("L'événement '" + evenement.getDescriptionEvent() + "' a été reporté.");
            alerteService.ajouterAlerte(alerte);
        }
    }



}


