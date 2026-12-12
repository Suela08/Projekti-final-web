document.addEventListener("DOMContentLoaded", () => {
const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const forgotLink = document.getElementById("forgotLink");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const toast = document.getElementById("toastMessage");

// Regex për email dhe fjalëkalim (të paktën 6 karaktere, pa hapësira)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const passwordRegex = /^\S{6,}$/;

let toastTimer;

function showToast(message) {
if (!toast) return;
toast.textContent = message;
toast.classList.add("show");

clearTimeout(toastTimer);
toastTimer = setTimeout(() => {
toast.classList.remove("show");
}, 3000);
}

function setError(input, errorEl, message) {
if (errorEl) errorEl.textContent = message;
if (input) input.classList.add("input-error");
return false;
}

function clearError(input, errorEl) {
if (errorEl) errorEl.textContent = "";
if (input) input.classList.remove("input-error");
return true;
}

function validateEmail() {
const value = emailInput.value.trim();

if (!value) {
return setError(emailInput, emailError, "Shkruani email adresën.");
}
if (!emailRegex.test(value)) {
return setError(emailInput, emailError, "Email adresa nuk është në formatin e duhur.");
}

return clearError(emailInput, emailError);
}

function validatePassword() {
const value = passwordInput.value;

if (!value) {
return setError(passwordInput, passwordError, "Shkruani fjalëkalimin.");
}
if (!passwordRegex.test(value)) {
return setError(passwordInput, passwordError, "Fjalëkalimi duhet të ketë të paktën 6 karaktere dhe pa hapësira.");
}

return clearError(passwordInput, passwordError);
}

if (emailInput) {
emailInput.addEventListener("input", validateEmail);
}

if (passwordInput) {
passwordInput.addEventListener("input", validatePassword);
}

if (forgotLink) {
forgotLink.addEventListener("click", (e) => {
e.preventDefault();
showToast("Udhëzimet për rivendosjen e fjalëkalimit u dërguan në email.");
});
}

if (form) {
form.addEventListener("submit", (e) => {
e.preventDefault();

const isEmailValid = validateEmail();
const isPasswordValid = validatePassword();

if (isEmailValid && isPasswordValid) {
showToast("U kyçët me sukses në Mobileria Fjolla!");
form.reset();
clearError(emailInput, emailError);
clearError(passwordInput, passwordError);
}
});
}
});
