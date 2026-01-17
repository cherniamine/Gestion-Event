package com.SMI.GestionLocataire.controllers;

import com.SMI.GestionLocataire.Services.AlerteServiceImpl;
import com.SMI.GestionLocataire.models.Alerte;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/alertes")
public class AlerteController {

    private final AlerteServiceImpl alerteService;

    @Autowired
    public AlerteController(AlerteServiceImpl alerteService) {
        this.alerteService = alerteService;
    }




    @GetMapping("visualAlerts")
    public ResponseEntity<List<Alerte>> GetAllVisualAlerts(){
        LocalDateTime dateTime = LocalDateTime.now();
        System.out.println(dateTime);
        String mode = "visuelle";
        return  new ResponseEntity<>(this.alerteService.getAllByDateAndType(dateTime,mode),HttpStatus.OK);
    }


}
