package com.SMI.GestionLocataire.Services;

import com.SMI.GestionLocataire.models.Alerte;
import com.SMI.GestionLocataire.repositories.AlerteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AlerteServiceImpl implements AlerteService {

    private final AlerteRepository alerteRepository;

    @Autowired
    private Environment env;

    @Autowired
    public AlerteServiceImpl(AlerteRepository alerteRepository) {
        this.alerteRepository = alerteRepository;
    }

    @Override
    public Alerte ajouterAlerte(Alerte alerte) {
        return alerteRepository.save(alerte);
    }

    public List<Alerte> getAllAlertes() {
        return alerteRepository.findAll();
    }

    public List<Alerte> getAllByDateAndType(LocalDateTime date, String type) {
        return this.alerteRepository.getAllByDateAlerteAndTypeAlerte(date, type);
    }

//    public void envoyerAlerteParEmail(Alerte alerte) {
//        // Récupération des informations de configuration pour l'envoi d'e-mail depuis le fichier application.properties
//        String host = env.getProperty("spring.mail.host");
//        String port = env.getProperty("spring.mail.port");
//        String username = env.getProperty("spring.mail.username");
//        String password = env.getProperty("spring.mail.password");
//        String recipient = env.getProperty("mail.recipient");
//
//        // Configuration des propriétés pour la session de messagerie
//        Properties props = new Properties();
//        props.put("mail.smtp.auth", "true");
//        props.put("mail.smtp.starttls.enable", "true");
//        props.put("mail.smtp.host", host);
//        props.put("mail.smtp.port", port);
//
//        // Création de la session de messagerie avec l'authentification
//        Session session = Session.getInstance(props, new Authenticator() {
//            @Override
//            protected PasswordAuthentication getPasswordAuthentication() {
//                return new PasswordAuthentication(username, password);
//            }
//        });
//
//        try {
//            // Création et envoi du message MIME
//            Message message = new MimeMessage(session);
//            message.setFrom(new InternetAddress(username));
//            message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(recipient));
//            message.setSubject("Nouvelle alerte - " + alerte.getTypeAlerte());
//
//            // Corps du message avec les détails de l'alerte
//            String emailContent = "Type d'alerte : " + alerte.getTypeAlerte() + "\n" +
//
//                    "Date de l'alerte : " + alerte.getDateAlerte() + "\n" +
//                    "Description de l'alerte : " + alerte.getDescriptionAlerte() + "\n";
//
//
//            message.setText(emailContent);
//
//            Transport.send(message);
//            System.out.println("E-mail envoyé avec succès à : " + recipient);
//        } catch (MessagingException e) {
//            System.err.println("Erreur lors de l'envoi de l'e-mail : " + e.getMessage());
//        }
//    }
}
