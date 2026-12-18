const form = document.getElementById("form-handle");

bindLiveCardPreview(TONE_CLASSES[getContacts().length % TONE_CLASSES.length]);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateContactForm()) return;

  const created = addContact({
    fullName: document.getElementById("contact-name").value,
    phone: document.getElementById("contact-phone").value,
    email: document.getElementById("contact-email").value,
    category: document.getElementById("contact-category").value,
    company: document.getElementById("contact-company").value,
    isFavorite: document.getElementById("contact-favorite").checked
  });

  window.location.href = "success.html?action=add&id=" + encodeURIComponent(created.id);
});
