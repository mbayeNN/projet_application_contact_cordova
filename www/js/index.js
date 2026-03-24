import { ContactController } from "./controller/ContactController.js";

// Initialisation de l'application
document.addEventListener("deviceready", () => {
    new ContactController();
}, false);