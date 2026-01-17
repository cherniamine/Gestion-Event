package com.SMI.GestionLocataire.repositories;


import com.SMI.GestionLocataire.models.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {
    Optional<Utilisateur> findByEmailAndMdp(String email, String mdp);

}
