const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-query");
const countBadge = document.getElementById("search-count");
const statusText = document.getElementById("search-status-text");
const letterNavList = document.getElementById("letter-nav-list");
const directoryGroups = document.getElementById("directory-groups");
const emptySearch = document.getElementById("empty-search");
const clearBtn = document.getElementById("clear-search-btn");
const clearInlineBtn = document.getElementById("clear-inline-btn");

function renderSearchPage() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = getSortedContacts().filter((c) => {
    if (!query) return true;
    return (
      c.fullName.toLowerCase().includes(query) ||
      c.phone.toLowerCase().includes(query) ||
      c.email.toLowerCase().includes(query) ||
      c.category.toLowerCase().includes(query) ||
      c.company.toLowerCase().includes(query)
    );
  });

  countBadge.textContent = filtered.length + " Indexed";
  if (clearInlineBtn) {
    clearInlineBtn.classList.toggle("d-none", !query);
  }
  statusText.textContent = query
    ? `Showing ${filtered.length} matching card(s) for "${searchInput.value.trim()}".`
    : "Type to filter cards in real time, or jump straight to a letter below.";

  const groups = {};
  filtered.forEach((contact) => {
    const first = (contact.fullName[0] || "#").toUpperCase();
    if (!groups[first]) groups[first] = [];
    groups[first].push(contact);
  });

  letterNavList.innerHTML = "";
  letters.forEach((letter) => {
    const li = document.createElement("li");
    if (groups[letter]) {
      li.className = "index-letter";
      li.innerHTML = `<a href="#letter-${letter.toLowerCase()}">${letter}</a>`;
    } else {
      li.className = "index-letter disabled";
      li.innerHTML = `<span>${letter}</span>`;
    }
    letterNavList.appendChild(li);
  });

  directoryGroups.innerHTML = "";
  if (filtered.length === 0) {
    emptySearch.classList.remove("d-none");
    return;
  }

  emptySearch.classList.add("d-none");
  Object.keys(groups).sort().forEach((letter) => {
    const items = groups[letter];
    const section = document.createElement("section");
    section.className = "letter-block";
    section.id = "letter-" + letter.toLowerCase();
    section.innerHTML = `
      <header class="letter-block-head">
        <div class="letter-block-left">
          <span class="letter-stamp">${letter}</span>
          <span class="letter-count">${items.length} card${items.length === 1 ? "" : "s"}</span>
        </div>
        <a href="#letter-nav" class="letter-top-link">Back to index ↑</a>
      </header>
      <div class="cards-grid"></div>
    `;

    const grid = section.querySelector(".cards-grid");
    items.forEach((contact) => grid.appendChild(createContactCard(contact)));
    directoryGroups.appendChild(section);
  });
}

searchInput.addEventListener("input", renderSearchPage);
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  renderSearchPage();
});

function clearSearch() {
  searchInput.value = "";
  renderSearchPage();
  searchInput.focus();
}

if (clearBtn) clearBtn.addEventListener("click", clearSearch);
if (clearInlineBtn) clearInlineBtn.addEventListener("click", clearSearch);

renderSearchPage();
