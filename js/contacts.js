// Default sample contacts for My Social Space
const defaultContacts = [
  {
    id: "k1",
    fullName: "Aarav Mehta",
    phone: "+1 (415) 555-0142",
    email: "aarav.mehta@northbeam.co",
    category: "Work",
    company: "Northbeam Studio",
    isFavorite: true,
    avatarColor: "tone-forest",
    createdAt: "2026-12-10"
  },
  {
    id: "k2",
    fullName: "Clara Lindholm",
    phone: "+1 (415) 555-0188",
    email: "clara.lindholm@gmail.com",
    category: "Friend",
    company: "Ceramic Collective",
    isFavorite: true,
    avatarColor: "tone-teal",
    createdAt: "2026-12-12"
  },
  {
    id: "k3",
    fullName: "Devon Okafor",
    phone: "+1 (646) 555-0134",
    email: "devon.okafor@harborpress.org",
    category: "Work",
    company: "Harbor Press",
    isFavorite: false,
    avatarColor: "tone-slate",
    createdAt: "2026-12-03"
  },
  {
    id: "k4",
    fullName: "Elena Navarro",
    phone: "+1 (312) 555-0176",
    email: "elena.navarro@homepost.net",
    category: "Family",
    company: "Navarro Bakery",
    isFavorite: true,
    avatarColor: "tone-terracotta",
    createdAt: "2026-12-14"
  },
  {
    id: "k5",
    fullName: "Julian Park",
    phone: "+1 (206) 555-0155",
    email: "julian@pinewoodlabs.io",
    category: "Work",
    company: "Pinewood Labs",
    isFavorite: true,
    avatarColor: "tone-olive",
    createdAt: "2026-12-15"
  },
  {
    id: "k6",
    fullName: "Maya Verma",
    phone: "+1 (510) 555-0191",
    email: "maya.verma@outlook.com",
    category: "Family",
    company: "Verma Botanicals",
    isFavorite: true,
    avatarColor: "tone-plum",
    createdAt: "2026-12-16"
  },
  {
    id: "k7",
    fullName: "Noah Bennett",
    phone: "+1 (617) 555-0120",
    email: "noah.bennett@kestrel.fm",
    category: "Friend",
    company: "Kestrel Radio",
    isFavorite: false,
    avatarColor: "tone-ochre",
    createdAt: "2026-12-07"
  },
  {
    id: "k8",
    fullName: "Priya Nair",
    phone: "+1 (408) 555-0163",
    email: "priya.nair@fieldnote.co",
    category: "Work",
    company: "Fieldnote Design",
    isFavorite: false,
    avatarColor: "tone-rust",
    createdAt: "2026-12-01"
  },
  {
    id: "k9",
    fullName: "Samuel Reyes",
    phone: "+1 (305) 555-0118",
    email: "sam.reyes@communityhub.org",
    category: "Other",
    company: "Neighborhood Library",
    isFavorite: false,
    avatarColor: "tone-teal",
    createdAt: "2026-11-28"
  }
];

const STORAGE_KEY = "my_social_space_contacts";

const TONE_CLASSES = [
  "tone-forest",
  "tone-terracotta",
  "tone-teal",
  "tone-ochre",
  "tone-plum",
  "tone-olive",
  "tone-slate",
  "tone-rust"
];

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function saveContacts(list) {
  const json = JSON.stringify(list);
  try {
    localStorage.setItem(STORAGE_KEY, json);
  } catch (e) {
    window.name = json;
  }
}

function getContacts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    try {
      const fallback = JSON.parse(window.name);
      if (Array.isArray(fallback)) return fallback;
    } catch (err) {
      // Ignore invalid fallback
    }
  }

  const initial = [...defaultContacts];
  saveContacts(initial);
  return initial;
}

function resetContacts() {
  const initial = [...defaultContacts];
  saveContacts(initial);
  updateSidebarCounts();
  return initial;
}

function getSortedContacts() {
  return [...getContacts()].sort((a, b) => a.fullName.localeCompare(b.fullName));
}

function getContactById(id) {
  return getContacts().find((c) => c.id === id) || null;
}

function addContact(newData) {
  const list = getContacts();
  const contact = {
    id: "k" + Date.now(),
    fullName: newData.fullName.trim(),
    phone: newData.phone.trim(),
    email: newData.email.trim(),
    category: newData.category,
    company: newData.company.trim(),
    isFavorite: Boolean(newData.isFavorite),
    avatarColor: TONE_CLASSES[list.length % TONE_CLASSES.length],
    createdAt: new Date().toISOString().slice(0, 10)
  };
  list.push(contact);
  saveContacts(list);
  updateSidebarCounts();
  return contact;
}

function updateContact(id, updatedData) {
  const list = getContacts();
  const contact = list.find((c) => c.id === id);
  if (!contact) return null;

  contact.fullName = updatedData.fullName.trim();
  contact.phone = updatedData.phone.trim();
  contact.email = updatedData.email.trim();
  contact.category = updatedData.category;
  contact.company = updatedData.company.trim();
  contact.isFavorite = Boolean(updatedData.isFavorite);
  saveContacts(list);
  updateSidebarCounts();
  return contact;
}

function deleteContactById(id) {
  const list = getContacts().filter((c) => c.id !== id);
  saveContacts(list);
  updateSidebarCounts();
}

function toggleFavoriteById(id) {
  const list = getContacts();
  const contact = list.find((c) => c.id === id);
  if (!contact) return null;
  contact.isFavorite = !contact.isFavorite;
  saveContacts(list);
  updateSidebarCounts();
  return contact;
}

function getUrlParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getTagClass(category) {
  const map = {
    Work: "tag-work",
    Family: "tag-family",
    Friend: "tag-friend"
  };
  return map[category] || "tag-other";
}

function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

function updateSidebarCounts() {
  const all = getContacts();
  const favCount = all.filter((c) => c.isFavorite).length;
  const recentCount = Math.min(all.length, 5);

  const elAll = document.getElementById("side-count-all");
  const elFav = document.getElementById("side-count-fav");
  const elRecent = document.getElementById("side-count-recent");

  if (elAll) elAll.textContent = all.length;
  if (elFav) elFav.textContent = favCount;
  if (elRecent) elRecent.textContent = recentCount;
}

function createContactCard(contact, options = {}) {
  const card = document.createElement("article");
  card.className = "calling-card";
  card.dataset.category = contact.category;

  const initials = escapeHtml(getInitials(contact.fullName));
  const safeName = escapeHtml(contact.fullName);
  const safePhone = escapeHtml(contact.phone);
  const safeEmail = escapeHtml(contact.email);
  const safeCompany = escapeHtml(contact.company || "Personal Contact");
  const safeCategory = escapeHtml(contact.category);
  const tagClass = getTagClass(contact.category);
  const starClass = contact.isFavorite ? "star-active" : "star-inactive";
  const starBtnClass = contact.isFavorite ? "star-btn is-fav" : "star-btn";

  card.innerHTML = `
    <div class="cc-head">
      <div class="cc-identity">
        <div class="monogram ${escapeHtml(contact.avatarColor)}">${initials}</div>
        <div class="cc-titles">
          <h2 class="cc-name">${safeName}</h2>
          <p class="cc-company">${safeCompany}</p>
        </div>
      </div>
      <div class="cc-right-meta">
        <button type="button" class="${starBtnClass}" title="Toggle Favorite" aria-label="Toggle favorite for ${safeName}">
          <svg class="star-icon ${starClass}" viewBox="0 0 24 24">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        </button>
      </div>
    </div>

    <div class="cc-info-grid">
      <div class="cc-info-item">
        <svg viewBox="0 0 24 24">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
        <span class="cc-phone" title="${safePhone}">${safePhone}</span>
      </div>
      <div class="cc-info-item">
        <svg viewBox="0 0 24 24">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
        <span title="${safeEmail}">${safeEmail}</span>
      </div>
    </div>

    <div class="cc-tags-row">
      <span class="tag ${tagClass}">${safeCategory}</span>
      ${options.showNewBadge ? '<span class="tag tag-new">✦ New</span>' : ""}
      ${options.showDate ? `
        <span class="cc-date-label">
          <svg viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          ${formatDate(contact.createdAt)}
        </span>` : ""}
    </div>

    <div class="cc-footer">
      <a href="contact-details.html?id=${encodeURIComponent(contact.id)}" class="cc-view-link">
        <span>Open Card</span>
        <svg viewBox="0 0 24 24">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </a>
      <div class="cc-icon-actions">
        <a href="edit-contact.html?id=${encodeURIComponent(contact.id)}" class="action-chip edit" title="Edit ${safeName}">
          <svg viewBox="0 0 24 24">
            <path d="M12 20h9"></path>
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
          </svg>
          <span>Edit</span>
        </a>
        <a href="delete-contact.html?id=${encodeURIComponent(contact.id)}" class="action-chip delete" title="Delete ${safeName}">
          <svg viewBox="0 0 24 24">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
          <span>Delete</span>
        </a>
      </div>
    </div>
  `;

  const starBtn = card.querySelector(".star-btn");
  starBtn.addEventListener("click", () => {
    const updated = toggleFavoriteById(contact.id);
    if (!updated) return;
    starBtn.classList.toggle("is-fav", updated.isFavorite);
    const icon = starBtn.querySelector(".star-icon");
    icon.classList.toggle("star-active", updated.isFavorite);
    icon.classList.toggle("star-inactive", !updated.isFavorite);
    if (options.onFavoriteToggle) {
      options.onFavoriteToggle(updated);
    }
  });

  return card;
}

// Initialize sidebar counters and mobile menu toggle
document.addEventListener("DOMContentLoaded", () => {
  updateSidebarCounts();

  const sidebar = document.getElementById("app-sidebar");
  const menuBtn = document.getElementById("mobile-menu-btn");
  if (sidebar && menuBtn) {
    menuBtn.addEventListener("click", () => {
      const open = sidebar.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }
});
