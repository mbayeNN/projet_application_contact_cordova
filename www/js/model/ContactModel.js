export class ContactModel {

    getContacts(success, error) {
        let options = new ContactFindOptions();
        options.multiple = true;
        options.hasPhoneNumber = true;
        options.filter = "";

        let fields = ["id", "displayName", "name", "phoneNumbers", "emails"];
        navigator.contacts.find(fields, success, error, options);
    }

    createContact(data, success, error) {
        let contact = navigator.contacts.create({displayName: data.name, nickname: data.name});
        let nameObj = new ContactName();
        nameObj.givenName = data.name;
        contact.name = nameObj;

        contact.phoneNumbers = [new ContactField('mobile', data.phone, true)];
        if(data.email) contact.emails = [new ContactField('email', data.email, true)];

        contact.save(success, error);
    }

    updateContact(oldContact, data, success, error) {
        // Supprimer l'ancien et créer un nouveau
        oldContact.remove(() => {
            this.createContact(data, success, error);
        }, error);
    }

    deleteContact(contact, success, error) {
        contact.remove(success, error);
    }
}