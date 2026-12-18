const id = getUrlParam("id");
const contact = getContactById(id) || (id ? null : getSortedContacts()[0]);

const editorWrap = document.getElementById("editor-layout");
const notFoundCard = document.getElementById("not-found-card");

if (!contact) {
  editorWrap.classList.add("d-none");
  notFoundCard.classList.remove("d-none");
} else {
  document.title = "Edit " + contact.fullName + " | My Social Space";
  document.getElementById("edit-subtitle").textContent = "Update the calling card details for " + contact.fullName + ".";
  document.getElementById("cancel-edit-link").href = "contact-details.html?id=" + encodeURIComponent(contact.id);

  document.getElementById("contact-name").value = contact.fullName;
  document.getElementById("contact-phone").value = contact.phone;
  document.getElementById("contact-email").value = contact.email;
  document.getElementById("contact-category").value = contact.category;
  document.getElementById("contact-company").value = contact.company;
  document.getElementById("contact-favorite").checked = contact.isFavorite;

  bindLiveCardPreview(contact.avatarColor);

  document.getElementById("form-handle").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateContactForm()) return;

    updateContact(contact.id, {
      fullName: document.getElementById("contact-name").value,
      phone: document.getElementById("contact-phone").value,
      email: document.getElementById("contact-email").value,
      category: document.getElementById("contact-category").value,
      company: document.getElementById("contact-company").value,
      isFavorite: document.getElementById("contact-favorite").checked
    });

    window.location.href = "success.html?action=edit&id=" + encodeURIComponent(contact.id);
  });
}
