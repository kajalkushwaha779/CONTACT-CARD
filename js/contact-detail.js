const id = getUrlParam("id");
const contact = getContactById(id) || (id ? null : getSortedContacts()[0]);

const detailsCard = document.getElementById("details-card");
const notFoundCard = document.getElementById("not-found-card");

if (!contact) {
  detailsCard.classList.add("d-none");
  notFoundCard.classList.remove("d-none");
} else {
  document.title = contact.fullName + " | My Social Space";

  const avatar = document.getElementById("name-avatar");
  avatar.textContent = getInitials(contact.fullName);
  avatar.className = "monogram dossier-avatar " + contact.avatarColor;

  document.getElementById("full-name").textContent = contact.fullName;
  document.getElementById("cover-company").textContent = contact.company || "Personal Contact";

  const tagClass = getTagClass(contact.category);
  const categoryBadge = document.getElementById("category");
  categoryBadge.textContent = contact.category;
  categoryBadge.className = "tag " + tagClass;

  const categoryGroup = document.getElementById("category-group");
  categoryGroup.textContent = contact.category;
  categoryGroup.className = "tag " + tagClass;

  document.getElementById("added-date-label").textContent = "Added " + formatDate(contact.createdAt);

  const phoneLink = document.getElementById("contact");
  phoneLink.textContent = contact.phone;
  phoneLink.href = "tel:" + contact.phone;

  const emailLink = document.getElementById("email");
  emailLink.textContent = contact.email;
  emailLink.href = "mailto:" + contact.email;

  document.getElementById("quick-email").href = "mailto:" + contact.email;

  document.getElementById("company").textContent = contact.company || "Not specified";
  document.getElementById("view-edit").href = "edit-contact.html?id=" + encodeURIComponent(contact.id);
  document.getElementById("view-delete").href = "delete-contact.html?id=" + encodeURIComponent(contact.id);

  const starBtn = document.getElementById("toggle-favorite-btn");
  const starIcon = document.getElementById("details-star-icon");

  function updateStarUI() {
    starIcon.classList.toggle("star-active", contact.isFavorite);
    starIcon.classList.toggle("star-inactive", !contact.isFavorite);
    starBtn.setAttribute("aria-pressed", String(contact.isFavorite));
  }

  updateStarUI();
  starBtn.addEventListener("click", () => {
    const updated = toggleFavoriteById(contact.id);
    if (updated) {
      contact.isFavorite = updated.isFavorite;
      updateStarUI();
    }
  });
}
