const grid = document.getElementById("favorites-grid");
const countBadge = document.getElementById("favorites-count");
const emptyState = document.getElementById("empty-favorites");

function renderFavorites() {
  const favorites = getSortedContacts().filter((c) => c.isFavorite);
  grid.innerHTML = "";
  countBadge.textContent = favorites.length + " Starred";

  if (favorites.length === 0) {
    emptyState.classList.remove("d-none");
    return;
  }

  emptyState.classList.add("d-none");
  favorites.forEach((contact) => {
    grid.appendChild(createContactCard(contact, { onFavoriteToggle: renderFavorites }));
  });
}

renderFavorites();
