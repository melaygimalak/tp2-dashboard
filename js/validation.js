function verifier(champ, message) {
    document.querySelector(`#err-${champ.id}`).textContent = message;

    champ.setAttribute("aria-invalid", message ? "true" : "false");

    return message === "";
}

// Validation du formulaire de connexion
const connexion = document.querySelector("#connexion");

if (connexion) {
    connexion.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = connexion.querySelector("#email");
        const password = connexion.querySelector("#password");

        let valide = true;

        if (!verifier(email,
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
            ? "" : "Adresse e-mail invalide")) {
            valide = false;
        }

        if (!verifier(password,
            password.value.length >= 8 &&
            /\d/.test(password.value)
            ? "" : "8 caractères minimum, dont un chiffre")) {
            valide = false;
        }

        if (valide) {
            window.location.href = "dashboard.html";
        }
    });
}

// Validation du formulaire d'inscription
const inscription = document.querySelector("#inscription");

if (inscription) {
    inscription.addEventListener("submit", function(e) {
        e.preventDefault();

        const nom = inscription.querySelector("#nom");
        const email = inscription.querySelector("#email");
        const password = inscription.querySelector("#password");
        const confirmation = inscription.querySelector("#confirmation");

        let valide = true;

        if (!verifier(nom,
            nom.value.trim().length >= 2
            ? "" : "Le nom doit contenir au moins 2 caractères")) {
            valide = false;
        }

        if (!verifier(email,
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
            ? "" : "Adresse e-mail invalide")) {
            valide = false;
        }

        if (!verifier(password,
            password.value.length >= 8 &&
            /\d/.test(password.value)
            ? "" : "8 caractères minimum, dont un chiffre")) {
            valide = false;
        }

        if (!verifier(confirmation,
            confirmation.value === password.value &&
            confirmation.value !== ""
            ? "" : "Les mots de passe ne correspondent pas")) {
            valide = false;
        }

        if (valide) {
            window.location.href = "dashboard.html";
        }
    });
}