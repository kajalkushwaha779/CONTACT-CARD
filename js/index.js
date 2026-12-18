const grid = document.getElementById("contacts-grid");
const countBadge = document.getElementById("contact-len");
const emptyState = document.getElementById("empty-state");
const emptyFiltered = document.getElementById("empty-filtered");
const resetBtn = document.getElementById("reset-contacts-btn");
const toolbarNote = document.getElementById("toolbar-note");
const filterButtons = document.querySelectorAll(".filter-pill");

const statTotal = document.getElementById("stat-total");
const statFav = document.getElementById("stat-fav");
const statWork = document.getElementById("stat-work");
const statPersonal = document.getElementById("stat-personal");

let activeCategory = "All";

function renderStats(allContacts) {
  if (statTotal) statTotal.textContent = allContacts.length;
  if (statFav) statFav.textContent = allContacts.filter((c) => c.isFavorite).length;
  if (statWork) statWork.textContent = allContacts.filter((c) => c.category === "Work").length;
  if (statPersonal) {
    statPersonal.textContent = allContacts.filter((c) => c.category === "Family" || c.category === "Friend").length;
  }
}

function renderAllContacts() {
  const allContacts = getSortedContacts();
  renderStats(allContacts);
  grid.innerHTML = "";
  countBadge.textContent = allContacts.length + (allContacts.length === 1 ? " Card" : " Cards");

  if (allContacts.length === 0) {
    emptyState.classList.remove("d-none");
    if (emptyFiltered) emptyFiltered.classList.add("d-none");
    if (toolbarNote) toolbarNote.textContent = "No cards saved";
    return;
  }

  emptyState.classList.add("d-none");

  const visible = activeCategory === "All"
    ? allContacts
    : allContacts.filter((c) => c.category === activeCategory);

  if (toolbarNote) {
    toolbarNote.textContent = `Showing ${visible.length} of ${allContacts.length} sorted A–Z`;
  }

  if (visible.length === 0) {
    if (emptyFiltered) emptyFiltered.classList.remove("d-none");
    return;
  }

  if (emptyFiltered) emptyFiltered.classList.add("d-none");
  visible.forEach((contact) => {
    grid.appendChild(
      createContactCard(contact, {
        onFavoriteToggle: () => renderStats(getSortedContacts())
      })
    );
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.filter;
    renderAllContacts();
  });
});

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    resetContacts();
    activeCategory = "All";
    filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "All"));
    renderAllContacts();
  });
}

renderAllContacts();
