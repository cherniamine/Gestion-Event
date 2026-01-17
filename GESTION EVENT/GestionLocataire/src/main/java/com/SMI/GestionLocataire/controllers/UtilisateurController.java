package com.SMI.GestionLocataire.controllers;

import com.SMI.GestionLocataire.Services.UtilisateurService;
import com.SMI.GestionLocataire.models.Utilisateur;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/utilisateurs")
public class UtilisateurController {

    private final UtilisateurService utilisateurService;

    public UtilisateurController(UtilisateurService utilisateurService) {
        this.utilisateurService = utilisateurService;
    }



    @PostMapping("/inscription")
    public ResponseEntity<?> inscrireUtilisateur(@RequestBody Utilisateur utilisateur) {
         utilisateurService.inscrireUtilisateur(utilisateur);
        return new ResponseEntity<>(HttpStatus.OK);
    }



    @PostMapping("/connexion")
    public ResponseEntity<Utilisateur> connecterUtilisateur(@RequestBody Utilisateur utilisateur) {
        Utilisateur utilisateur1 = utilisateurService.authentifierUtilisateur(utilisateur.getEmail(), utilisateur.getMdp());
        if (utilisateur1!=null) {
            return new ResponseEntity<>(utilisateur1,HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
    }

    @PatchMapping(value = "/{id}")
    public ResponseEntity<Utilisateur> mettreAJourUtilisateur(@PathVariable Long id, @RequestBody Utilisateur utilisateur) {

        Utilisateur utilisateurMisAJour = utilisateurService.mettreAjourUtilisateur(id, utilisateur);
        return ResponseEntity.ok().body(utilisateurMisAJour);
    }


    @PostMapping(value ="/deconnexion")
    public ResponseEntity<String> deconnecterUtilisateur() {
        utilisateurService.deconnecterUtilisateur();
        return ResponseEntity.ok().body("Déconnexion réussie");
    }

    @PutMapping(value ="/{id}/{oldPass}/{newPass}")
    public ResponseEntity<?> modifierMotDePasse(@PathVariable("id") Long utilisateurId, @PathVariable("oldPass") String oldPass,@PathVariable("newPass") String newPass) {
        boolean modifie = utilisateurService.modifierMotDePasse(utilisateurId,oldPass,newPass);
        if (modifie) {
            return new ResponseEntity<>(HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
    }


    @GetMapping(value ="/profil", consumes = MediaType.APPLICATION_FORM_URLENCODED_VALUE)
    public String afficherProfil(Model model, HttpSession session) {
        // Récupérer les informations de l'utilisateur connecté depuis la session
        Utilisateur utilisateurConnecte = (Utilisateur) session.getAttribute("utilisateurConnecte");

        // Ajouter les informations de l'utilisateur au modèle
        model.addAttribute("utilisateur", utilisateurConnecte);

        // Retourner le nom de la vue à afficher (dans ce cas, le nom du fichier HTML)
        return "profil";
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> supprimerCompte(@PathVariable Long id) {
        utilisateurService.supprimerCompte(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }



}
