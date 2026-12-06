const REDIRECT_URL = "login.html";

const form = document.getElementById("signupForm");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const termsInput = document.getElementById("terms");

document.querySelectorAll(".toggle-password").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    const visible = input.type === "text";
    input.type = visible ? "password" : "text";
    btn.setAttribute("aria-pressed", String(!visible));
    btn.setAttribute(
      "aria-label",
      visible ? "Afficher le mot de passe" : "Masquer le mot de passe",
    );
  });
});

function setError(input, message) {
  const field = input.closest(".field");
  const error = document.getElementById(input.id + "Error");
  field.classList.toggle("invalid", Boolean(message));
  error.textContent = message || "";
}

function validate() {
  let ok = true;

  if (fullnameInput.value.trim().length < 2) {
    setError(fullnameInput, "Saisissez votre nom complet.");
    ok = false;
  } else {
    setError(fullnameInput, "");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
    setError(emailInput, "Saisissez une adresse e-mail valide.");
    ok = false;
  } else {
    setError(emailInput, "");
  }

  if (!/^[0-9+\s().\-]{6,20}$/.test(phoneInput.value.trim())) {
    setError(phoneInput, "Saisissez un numéro de téléphone valide.");
    ok = false;
  } else {
    setError(phoneInput, "");
  }

  if (passwordInput.value.length < 8) {
    setError(
      passwordInput,
      "Le mot de passe doit contenir au moins 8 caractères.",
    );
    ok = false;
  } else {
    setError(passwordInput, "");
  }

  if (confirmInput.value !== passwordInput.value || confirmInput.value === "") {
    setError(confirmInput, "Les mots de passe ne correspondent pas.");
    ok = false;
  } else {
    setError(confirmInput, "");
  }

  if (!termsInput.checked) {
    setError(termsInput, "Vous devez accepter les conditions pour continuer.");
    ok = false;
  } else {
    setError(termsInput, "");
  }

  return ok;
}

[fullnameInput, emailInput, phoneInput, passwordInput, confirmInput].forEach(
  (input) => {
    input.addEventListener("input", () => setError(input, ""));
  },
);
termsInput.addEventListener("change", () => setError(termsInput, ""));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate()) return;

  window.location.href = REDIRECT_URL;
});
