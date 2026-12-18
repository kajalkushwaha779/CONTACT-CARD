const grid = document.getElementById("recent-grid");
const countBadge = document.getElementById("recent-count");
const emptyState = document.getElementById("empty-recent");

function renderRecent() {
  const recentContacts = [...getContacts()]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  grid.innerHTML = "";
  countBadge.textContent = recentContacts.length + " Recent";

  if (recentContacts.length === 0) {
    emptyState.classList.remove("d-none");
    return;
  }

  emptyState.classList.add("d-none");
  recentContacts.forEach((contact) => {
    grid.appendChild(createContactCard(contact, { showNewBadge: true, showDate: true }));
  });
}

renderRecent();
