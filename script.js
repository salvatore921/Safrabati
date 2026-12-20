const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "Maquette validée : le formulaire doit être relié à l'envoi du site.";
  form.querySelector("button").textContent = "Demande prête";
});
