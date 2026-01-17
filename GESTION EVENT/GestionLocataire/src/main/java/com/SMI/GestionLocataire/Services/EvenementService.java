package com.SMI.GestionLocataire.Services;

import com.SMI.GestionLocataire.models.Evenement;
import com.SMI.GestionLocataire.repositories.EvenementRepository;
import jakarta.mail.*;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Properties;

@Service
public class EvenementService {

    @Autowired
    private EvenementRepository evenementRepository;
    @Autowired
    private Environment env;

    public Evenement creerEvenement(Evenement evenement) {
        Evenement nouvelEvenement = evenementRepository.save(evenement);
        envoyerAlerteParEmail(nouvelEvenement); // Appel de la méthode envoyerAlerteParEmail après avoir créé l'événement
        return nouvelEvenement;
    }

    public Evenement modifierEvenement(Long id, Evenement evenementDetails) {
        Evenement evenement = evenementRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Evenement non trouvé avec l'ID : " + id));

        // Mettre à jour les détails de l'événement avec les nouveaux détails
        evenement.setDescriptionEvent(evenementDetails.getDescriptionEvent());
        evenement.setDateEvent(evenementDetails.getDateEvent());
        evenement.setStatutEvent(evenementDetails.getStatutEvent());
        evenement.setFrequenceEvent(evenementDetails.getFrequenceEvent());
        evenement.setProrogeableEvent(evenementDetails.isProrogeableEvent());

        return evenementRepository.save(evenement);
    }

    public void supprimerEvenement(Long idEvenement) {
        evenementRepository.deleteById(idEvenement);
    }

    public Evenement voirDetailEvent(Long idEvenement) {
        return  evenementRepository.findById(idEvenement).orElse(null);
    }

    public List<Evenement> getAllEvenements() {
        return evenementRepository.findAll();
    }

    public Evenement getEvenementById(Long id) {
        Optional<Evenement> optionalEvenement = evenementRepository.findById(id);
        return optionalEvenement.orElse(null);
    }


    public List<Evenement> getEvenementsManques() {

        return evenementRepository.findEvenementsManques();
    }

    public Evenement marquerEvenementCommeTermine(Long idEvenement) {
        Evenement evenement = evenementRepository.findById(idEvenement)
                .orElseThrow(() -> new EntityNotFoundException("Evenement non trouvé avec l'ID : " + idEvenement));

        // Mettre à jour le statut de l'événement comme "Terminé"
        evenement.setStatutEvent("Terminé");

        return evenementRepository.save(evenement);
    }

    public void envoyerAlerteParEmail(Evenement evenement) {
        // Récupération des informations de configuration pour l'envoi d'e-mail depuis le fichier application.properties
        String host = env.getProperty("spring.mail.host");
        String port = env.getProperty("spring.mail.port");
        String username = env.getProperty("spring.mail.username");
        String password = env.getProperty("spring.mail.password");
        String recipient = env.getProperty("mail.recipient");

        // Configuration des propriétés pour la session de messagerie
        Properties props = new Properties();
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.starttls.enable", "true");
        props.put("mail.smtp.host", host);
        props.put("mail.smtp.port", port);

        // Création de la session de messagerie avec l'authentification
        Session session = Session.getInstance(props, new Authenticator() {
            @Override
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(username, password);
            }
        });

        try {
            // Création et envoi du message MIME
            Message message = new MimeMessage(session);
            message.setFrom(new InternetAddress(username));
            message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(recipient));
            message.setSubject("événement n°" + evenement.getId());

            // Corps du message avec les détails de l'alerte
            // Corps du message avec les détails de l'alerte
            String emailContent = "Description de l'événement : " + evenement.getDescriptionEvent()+ "\n" +
                    "Date de l'événement : " + evenement.getDateEvent() + "\n" +
                    "Prorogeable : " + evenement.isProrogeableEvent() + "\n";

          // Vérifier si l'option de l'événement est vide avant de l'ajouter au contenu de l'e-mail
            if (evenement.getOptionEvent() != null && !evenement.getOptionEvent().isEmpty()) {
                emailContent += "Option : " + evenement.getOptionEvent() + "\n";
            }

            message.setText(emailContent);

            Transport.send(message);
            System.out.println("E-mail envoyé avec succès à : " + recipient);
        } catch (MessagingException e) {
            System.err.println("Erreur lors de l'envoi de l'e-mail : " + e.getMessage());
        }
    }



}