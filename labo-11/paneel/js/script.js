// js/script.js - oefening 1: het paneel en de teller (modeloplossing)

const paneelknop = document.querySelector(".paneelknop");
const paneel = document.querySelector(".paneel");
const bestelknop = document.querySelector(".bestel");
const teller = document.querySelector(".teller");
let aantal = 0;

// the panel: the class is the state, the button reports it
function werkKnopBij(isOpen) {
  paneelknop.setAttribute("aria-expanded", isOpen);
  paneelknop.textContent = isOpen ? "Sluiten" : "Vandaag";
}

paneelknop.addEventListener("click", () => {
  const isOpen = paneel.classList.toggle("open");
  werkKnopBij(isOpen);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    paneel.classList.remove("open");
    werkKnopBij(false);
  }
});

// the counter: the number lives in a let, the page shows it
bestelknop.addEventListener("click", () => {
  aantal++;

  const woord = aantal === 1 ? "koffie" : "koffies";
  teller.textContent = `${aantal} ${woord} besteld`;
  teller.classList.toggle("druk", aantal >= 5);
});
