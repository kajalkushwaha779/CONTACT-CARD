const action = getUrlParam("action");
const id = getUrlParam("id");

const titleEl = document.getElementById("success-title");
const msgEl = document.getElementById("success-message");
const viewLink = document.getElementById("view-updated-link");

if (action === "add") {
  titleEl.textContent = "Card Added to My Social Space!";
  msgEl.textContent = "Your new calling card has been saved and indexed in your directory.";
} else if (action === "edit") {
  titleEl.textContent = "Changes Saved!";
  msgEl.textContent = "The calling card has been updated with your latest details.";
} else if (action === "delete") {
  titleEl.textContent = "Card Removed";
  msgEl.textContent = "The contact card has been permanently deleted from your directory.";
}

if (id && (action === "add" || action === "edit")) {
  viewLink.href = "contact-details.html?id=" + encodeURIComponent(id);
  viewLink.classList.remove("d-none");
}
