package com.SMI.GestionLocataire.repositories;

import com.SMI.GestionLocataire.models.Alerte;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AlerteRepository extends JpaRepository<Alerte, Long> {

    Alerte save(Alerte alerte);
    @Query("SELECT a FROM Alerte a WHERE DATE(a.dateAlerte) = DATE(:dateAlert) AND a.mode = :mode ")
    List<Alerte> getAllByDateAlerteAndTypeAlerte(LocalDateTime dateAlert, String mode);
}
