package com.SMI.GestionLocataire.Services;

import com.SMI.GestionLocataire.models.Alerte;
import org.springframework.stereotype.Service;

@Service
public interface AlerteService {
    Alerte ajouterAlerte(Alerte alerte);

}