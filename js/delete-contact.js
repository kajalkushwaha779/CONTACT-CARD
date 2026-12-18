const id = getUrlParam("id");
const contact = getContactById(id) || (id ? null : getSortedContacts()[0]);

if (!contact) {
  window.location.href = "index.html";
} else {
  document.getElementById("delete-target-name").textContent = contact.fullName;

  const avatar = document.getElementById("preview-avatar");
  avatar.textContent = getInitials(contact.fullName);
  avatar.className = "monogram ticket-preview-avatar " + contact.avatarColor;

  document.getElementById("preview-name").textContent = contact.fullName;
  document.getElementById("preview-number").textContent = contact.phone;
  document.getElementById("preview-email").textContent = contact.email;
  document.getElementById("cancel-delete-link").href = "contact-details.html?id=" + encodeURIComponent(contact.id);

  document.getElementById("confirm-delete").addEventListener("click", () => {
    deleteContactById(contact.id);
    window.location.href = "success.html?action=delete";
  });
}
