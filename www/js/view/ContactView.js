export class ContactView {

    displayContacts(contacts) {
        let list = "";
        for (const contact of contacts) {
            if(contact.phoneNumbers && contact.phoneNumbers.length > 0){
                let phone = contact.phoneNumbers[0].value;
                let email = (contact.emails && contact.emails.length>0) ? contact.emails[0].value : "Non disponible";
                let fullName = contact.displayName || (contact.name ? `${contact.name.givenName||""} ${contact.name.familyName||""}`.trim() : "Sans nom");

                list += `<li>
                    <a href="#detailPage" class="contact-item" data-id="${contact.id}" data-name="${fullName}" data-phone="${phone}" data-email="${email}">
                        <img src="img/contact.png">
                        <h2>${fullName}</h2>
                        <p>${phone}</p>
                    </a>
                </li>`;
            }
        }
        $("#contactList").html(list).listview("refresh");
    }

    fillDetails(name, phone, email) {
        $("#detailName").text(name);
        $("#detailPhone").text(phone);
        $("#detailEmail").text(email);
    }

    fillEditForm(contact) {
        $("#editName").val(contact.displayName);
        $("#editPhone").val(contact.phoneNumbers && contact.phoneNumbers[0] ? contact.phoneNumbers[0].value : "");
        $("#editEmail").val(contact.emails && contact.emails[0] ? contact.emails[0].value : "");
    }

    clearAddForm() {
        $("#newName,#newPhone,#newEmail").val("");
    }
}