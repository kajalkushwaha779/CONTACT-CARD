function showFieldError(input, alertBox, message) {
  if (message) {
    input.classList.add("is-invalid");
    alertBox.textContent = message;
    alertBox.classList.remove("d-none");
    return false;
  }
  input.classList.remove("is-invalid");
  alertBox.textContent = "";
  alertBox.classList.add("d-none");
  return true;
}

function validateContactForm() {
  const nameInput = document.getElementById("contact-name");
  const phoneInput = document.getElementById("contact-phone");
  const emailInput = document.getElementById("contact-email");

  const nameAlert = document.getElementById("name-alert");
  const phoneAlert = document.getElementById("contact-alert");
  const emailAlert = document.getElementById("email-alert");

  let isValid = true;

  if (nameInput.value.trim().length < 2) {
    isValid = showFieldError(nameInput, nameAlert, "Please enter a full name (at least 2 characters).") && isValid;
  } else {
    showFieldError(nameInput, nameAlert, "");
  }

  if (phoneInput.value.trim().length < 7) {
    isValid = showFieldError(phoneInput, phoneAlert, "Please enter a valid phone number.") && isValid;
  } else {
    showFieldError(phoneInput, phoneAlert, "");
  }

  const emailVal = emailInput.value.trim();
  if (!emailVal.includes("@") || !emailVal.includes(".")) {
    isValid = showFieldError(emailInput, emailAlert, "Please enter a valid email address.") && isValid;
  } else {
    showFieldError(emailInput, emailAlert, "");
  }

  return isValid;
}

// Bind live calling card preview beside the Add / Edit forms
function bindLiveCardPreview(initialToneClass) {
  const card = document.getElementById("preview-card");
  if (!card) return;

  const nameInput = document.getElementById("contact-name");
  const phoneInput = document.getElementById("contact-phone");
  const emailInput = document.getElementById("contact-email");
  const categorySelect = document.getElementById("contact-category");
  const companyInput = document.getElementById("contact-company");
  const favCheckbox = document.getElementById("contact-favorite");

  const pvMonogram = document.getElementById("pv-monogram");
  const pvName = document.getElementById("pv-name");
  const pvCompany = document.getElementById("pv-company");
  const pvPhone = document.getElementById("pv-phone");
  const pvEmail = document.getElementById("pv-email");
  const pvTag = document.getElementById("pv-tag");
  const pvStar = document.getElementById("pv-star");

  if (initialToneClass && pvMonogram) {
    pvMonogram.className = "monogram preview-monogram " + initialToneClass;
  }

  function sync() {
    const nameVal = nameInput.value.trim();
    const companyVal = companyInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const emailVal = emailInput.value.trim();
    const catVal = categorySelect.value;

    card.dataset.category = catVal;
    pvMonogram.textContent = nameVal ? getInitials(nameVal) : "MS";
    pvName.textContent = nameVal || "Full Name";
    pvCompany.textContent = companyVal || "Company / Personal";
    pvPhone.textContent = phoneVal || "+1 (555) 000-0000";
    pvEmail.textContent = emailVal || "name@example.com";
    pvTag.textContent = catVal;
    pvTag.className = "tag " + getTagClass(catVal);
    if (pvStar) {
      pvStar.classList.toggle("star-active", favCheckbox.checked);
      pvStar.classList.toggle("star-inactive", !favCheckbox.checked);
    }
  }

  [nameInput, phoneInput, emailInput, companyInput].forEach((el) => {
    el.addEventListener("input", sync);
  });
  categorySelect.addEventListener("change", sync);
  favCheckbox.addEventListener("change", sync);
  sync();
}
