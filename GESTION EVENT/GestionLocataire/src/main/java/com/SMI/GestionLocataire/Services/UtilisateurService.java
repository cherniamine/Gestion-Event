package com.SMI.GestionLocataire.Services;

import com.SMI.GestionLocataire.models.Utilisateur;
import com.SMI.GestionLocataire.repositories.UtilisateurRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.util.Optional;

@Service
public class UtilisateurService {
    @Autowired
    private  UtilisateurRepository utilisateurRepository;




    public Utilisateur inscrireUtilisateur(Utilisateur utilisateur) {
        // Logique pour inscrire un nouvel utilisateur
        utilisateurRepository.save(utilisateur);
        return utilisateur;
    }

    public  Utilisateur authentifierUtilisateur(String email, String mdp) {
        return utilisateurRepository.findByEmailAndMdp(email,mdp).orElse(null);
    }

    public boolean modifierMotDePasse(Long idUtilisateur, String ancienMotDePasse, String nouveauMotDePasse) {
        Optional<Utilisateur> utilisateurOptional = utilisateurRepository.findById(idUtilisateur);

        if (utilisateurOptional.isPresent()) {
            Utilisateur utilisateur = utilisateurOptional.get();

            if (utilisateur.getMdp().equals(ancienMotDePasse)) {
                utilisateur.setMdp(nouveauMotDePasse);
                utilisateurRepository.save(utilisateur);
                return true;
            } else {
                return false; // Ancien mot de passe incorrect
            }
        } else {
            return false; // Utilisateur non trouvé
        }
    }


    public void supprimerCompte(Long idUtilisateur) {
        // Logique pour supprimer un compte utilisateur
        utilisateurRepository.deleteById(idUtilisateur);
    }

    public Utilisateur mettreAjourUtilisateur(Long id, Utilisateur utilisateur) {
        // Logique pour mettre à jour l'utilisateur
        Utilisateur utilisateurMaj = utilisateurRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Utilisateur non trouvé"));

        // Mettre à jour les attributs de l'utilisateur
        if(!utilisateur.getNom().isEmpty()){utilisateurMaj.setNom(utilisateur.getNom());}
        if(!utilisateur.getPrenom().isEmpty()){utilisateurMaj.setPrenom(utilisateur.getPrenom());}
        if(!utilisateur.getEmail().isEmpty()){utilisateurMaj.setEmail(utilisateur.getEmail());}

        // Enregistrer les modifications dans la base de données
        return utilisateurRepository.save(utilisateurMaj);
    }

    public void deconnecterUtilisateur() {
        HttpServletRequest request = ((ServletRequestAttributes) RequestContextHolder.currentRequestAttributes()).getRequest();
        HttpSession session = request.getSession(false);
        if (session != null) {
            session.invalidate();
        }
    }

    public String getEmailUtilisateurConnecte() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.isAuthenticated()) {
            Object principal = authentication.getPrincipal();
            if (principal instanceof Utilisateur) {
                Utilisateur utilisateur = (Utilisateur) principal;
                return utilisateur.getEmail();
            }
        }
        return null;
    }

}



