function isValidEmail(email) {
    const regex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;
    return regex.test(email);
}


// Valider l'adresse e-mail lors de la soumission du formulaire
const form = document.querySelector('form');
const emailInput = document.getElementById('email');

emailInput.required = true;

form.addEventListener('submit', function (event) {
    if (!isValidEmail(emailInput.value)) {
        // Si l'adresse e-mail n'est pas valide, afficher un message d'erreur
        emailInput.classList.add('is-invalid');
        emailInput.setCustomValidity('Veuillez entrer une adresse e-mail valide.');
        event.preventDefault();
    } else {
        // Si l'adresse e-mail est valide, retirer le message d'erreur
        emailInput.classList.remove('is-invalid');
        emailInput.setCustomValidity('');
    }
});


<!-- Script JavaScript pour la redirection -->
function redirectToLoginPage() {
    window.location.href = 'http://localhost:63342/GestionLocataire/templates/espace_utilisateur/connexion.html';
    return false; // Empêcher l'envoi du formulaire
}

function redirectToLoginPage() {
    alert("L'inscription a été effectuée avec succès.");
    window.location.href = "http://localhost:63342/GestionLocataire/templates/espace_utilisateur/connexion.html";
    return false; // Prevent form submission
}


<!-- Script JavaScript pour la validation de l'email -->

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateForm() {
    const emailInput = document.getElementById('email');
    const email = emailInput.value;

    if (!validateEmail(email)) {
        alert("Veuillez saisir une adresse e-mail valide.");
        emailInput.focus();
        return false;
    }

    return true;
}

document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form');
    form.addEventListener('submit', function (event) {
        if (!validateForm()) {
            event.preventDefault();
        }
    });
});




// Fonction pour rediriger vers la page d'accueil ou afficher une alerte en fonction de la réponse
function redirectToAccueil() {
    var email = document.getElementById('email').value;
    var motDePasse = document.getElementById('motDePasse').value;

    // Création de l'objet XMLHttpRequest
    var xhr = new XMLHttpRequest();

    // Endpoint pour la connexion
    var url = "http://localhost:8080/utilisateurs/connexion";

    // Paramètres de la requête
    var params = "email=" + email + "&motDePasse=" + motDePasse;

    // Définition de la méthode et de l'URL
    xhr.open("POST", url, true);

    // En-tête de la requête
    xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");

    // Callback lorsque la requête est terminée
    xhr.onload = function () {
        if (xhr.status == 200) { // Si la connexion réussie
            console.log(xhr.response);
            window.location.href = 'http://localhost:63342/GestionLocataire/templates/accuille/accueil.html';
        } else { // Si la connexion échoue
            alert("Email ou mot de passe incorrect");
        }
    };

    // Envoi de la requête avec les paramètres du formulaire
    xhr.send(params);

    // Empêcher le comportement par défaut du formulaire
    return false;
}




// Fonction de validation du formulaire d'inscription
function validateForm() {
    const emailInput = document.getElementById('email');
    const email = emailInput.value.trim();

    if (!validateEmail(email)) {
        alert('Veuillez saisir une adresse e-mail valide.');
        emailInput.focus(); // Mettre le focus sur le champ email
        return false; // Empêcher l'envoi du formulaire
    }

    return true; // Envoyer le formulaire si tout est valide
}

// Écouter l'événement de soumission du formulaire et appeler la fonction de validation
document.querySelector('form').addEventListener('submit', function(event) {
    if (!validateForm()) {
        event.preventDefault(); // Empêcher l'envoi du formulaire si la validation échoue
    }
});