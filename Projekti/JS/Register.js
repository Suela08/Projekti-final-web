const registerForm = document.getElementById("registerForm");
const toast = document.getElementById("toastMessage");

function showMessage(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;

    if (fullname.length < 3) {
        showMessage("Shkruani emrin dhe mbiemrin.");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage("Email adresa nuk është valide.");
        return;
    }

    if (phone.length < 8) {
        showMessage("Shkruani numrin e telefonit.");
        return;
    }

    if (password.length < 6) {
        showMessage("Fjalëkalimi duhet të ketë së paku 6 karaktere.");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Fjalëkalimet nuk përputhen.");
        return;
    }

    if (!terms) {
        showMessage("Duhet t'i pranoni kushtet e përdorimit.");
        return;
    }

    showMessage("Urime! Regjistrimi u plotësua me sukses.");
    registerForm.reset();
});