const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Faleminderit! Mesazhi juaj u pranua.");
    this.reset();
  });
}
