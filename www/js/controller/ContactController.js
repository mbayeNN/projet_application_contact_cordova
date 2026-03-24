import { ContactModel } from "../model/ContactModel.js";
import { ContactView } from "../view/ContactView.js";

export class ContactController {

    constructor() {
        this.model = new ContactModel();
        this.view = new ContactView();
        this.currentContact = null;

        this.init();
    }

    init() {
        document.addEventListener("deviceready", () => this.onDeviceReady(), false);

        // Click sur contact
        $(document).on("click", ".contact-item", (e) => this.selectContact(e));

        // Ajouter contact
        $(document).on("click", "#saveContact", () => this.addContact());

        // Modifier contact
        $(document).on("click", "#editContact", () => this.prepareEdit());
        $(document).on("click", "#updateContact", () => this.updateContact());

        // Supprimer contact
        $(document).on("click", "#deleteContact", () => this.deleteContact());
    }

    onDeviceReady() {
        if(cordova.platformId === "android") {
            let permissions = cordova.plugins.permissions;
            permissions.requestPermissions(
                [permissions.READ_CONTACTS, permissions.WRITE_CONTACTS],
                (status) => { if(status.hasPermission) this.loadContacts(); else alert("Permission refusée"); },
                () => alert("Erreur demande permission")
            );
        } else {
            this.loadContacts(); // iOS
        }
    }

    loadContacts() {
        this.model.getContacts(
            (contacts) => this.view.displayContacts(contacts),
            (err) => alert("Erreur chargement contacts: " + JSON.stringify(err))
        );
    }

    selectContact(e) {
        let el = $(e.currentTarget);
        let name = el.data("name");
        let phone = el.data("phone");
        let email = el.data("email");

        this.view.fillDetails(name, phone, email);

        // Récupérer le contact complet
        let options = new ContactFindOptions();
        options.filter = name;
        options.multiple = true;

        navigator.contacts.find(
            ["displayName","phoneNumbers","emails","name","id"],
            (contacts) => { this.currentContact = contacts.find(c => c.displayName===name || (c.name && c.name.givenName===name)); },
            () => alert("Impossible de récupérer le contact complet"),
            options
        );
    }

    addContact() {
        let name = $("#newName").val().trim();
        let phone = $("#newPhone").val().trim();
        let email = $("#newEmail").val().trim();
        if(!name || !phone){ alert("Nom et téléphone obligatoires !"); return; }

        this.model.createContact({name, phone, email},
            () => {
                alert("Contact ajouté !");
                this.view.clearAddForm();
                $.mobile.changePage("#profilePage");
                this.loadContacts();
            },
            (err) => alert("Erreur ajout : " + JSON.stringify(err))
        );
    }

    prepareEdit() {
        if(!this.currentContact) return;
        this.view.fillEditForm(this.currentContact);
        $.mobile.changePage("#editPage");
    }

    updateContact() {
        if(!this.currentContact) return;
        let name = $("#editName").val().trim();
        let phone = $("#editPhone").val().trim();
        let email = $("#editEmail").val().trim();
        if(!name || !phone){ alert("Nom et téléphone obligatoires !"); return; }

        this.model.updateContact(this.currentContact, {name, phone, email},
            () => {
                alert("Contact modifié !");
                this.currentContact = null;
                $.mobile.changePage("#profilePage");
                this.loadContacts();
            },
            (err) => alert("Erreur modification : "+JSON.stringify(err))
        );
    }

    deleteContact() {
        if(!this.currentContact) return;

        this.model.deleteContact(this.currentContact,
            () => {
                alert("Contact supprimé !");
                this.currentContact = null;
                $.mobile.changePage("#profilePage");
                this.loadContacts();
            },
            (err) => alert("Erreur suppression : "+JSON.stringify(err))
        );
    }
}