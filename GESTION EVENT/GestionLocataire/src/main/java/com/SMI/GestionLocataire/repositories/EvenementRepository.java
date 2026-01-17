package com.SMI.GestionLocataire.repositories;

import com.SMI.GestionLocataire.models.Evenement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EvenementRepository extends JpaRepository<Evenement, Long> {

    @Query("SELECT e FROM Evenement e WHERE e.statutEvent = 'Manqué'")
    List<Evenement> findEvenementsManques();
}

