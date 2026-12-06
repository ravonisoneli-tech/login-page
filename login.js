const REDIRECT_URL = "index.html";

const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("togglePassword");

toggleBtn.addEventListener("click", () => {
  const visible = passwordInput.type === "text";
  passwordInput.type = visible ? "password" : "text";
  toggleBtn.setAttribute("aria-pressed", String(!visible));
  toggleBtn.setAttribute(
    "aria-label",
    visible ? "Afficher le mot de passe" : "Masquer le mot de passe",
  );
});

function setError(input, message) {
  const field = input.closest(".field");
  const error = document.getElementById(input.id + "Error");
  field.classList.toggle("invalid", Boolean(message));
  error.textContent = message || "";
}

function validate() {
  let ok = true;

  const email = emailInput.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError(emailInput, "Saisissez une adresse e-mail valide.");
    ok = false;
  } else {
    setError(emailInput, "");
  }

  const phone = phoneInput.value.trim();
  if (!/^[0-9+\s().\-]{6,20}$/.test(phone)) {
    setError(phoneInput, "Saisissez un numéro de téléphone valide.");
    ok = false;
  } else {
    setError(phoneInput, "");
  }

  if (passwordInput.value.length < 6) {
    setError(
      passwordInput,
      "Le mot de passe doit contenir au moins 6 caractères.",
    );
    ok = false;
  } else {
    setError(passwordInput, "");
  }

  return ok;
}

[emailInput, phoneInput, passwordInput].forEach((input) => {
  input.addEventListener("input", () => setError(input, ""));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate()) return;

  window.location.href = REDIRECT_URL;
});
