// js/script.js - oefening 5: de tweeling (modeloplossing)

const kleuren = ["paars", "rood", "blauw", "groen", "bruin"];

const vakken = document.querySelectorAll(".vak");
const melding = document.querySelector(".melding");
const startKnop = document.querySelector(".start");
const stopKnop = document.querySelector(".stop");
let klok = null;

function willekeurigGetal(min, max) {
  // whole number from min up to and including max
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function toonNieuweRonde() {
  for (const vak of vakken) {
    vak.dataset.kleur = kleuren[willekeurigGetal(0, kleuren.length - 1)];
    vak.textContent = willekeurigGetal(1, 9);
  }

  const zelfdeKleur = vakken[0].dataset.kleur === vakken[1].dataset.kleur;
  const zelfdeGetal = vakken[0].textContent === vakken[1].textContent;

  if (zelfdeKleur && zelfdeGetal) {
    melding.textContent = "Zelfde kleur en zelfde getal";
  } else if (zelfdeKleur) {
    melding.textContent = "Zelfde kleur";
  } else if (zelfdeGetal) {
    melding.textContent = "Zelfde getal";
  } else {
    melding.textContent = "";
  }
}

startKnop.addEventListener("click", () => {
  clearInterval(klok); // stop the previous interval first, or they pile up
  klok = setInterval(toonNieuweRonde, 500);
});

stopKnop.addEventListener("click", () => {
  clearInterval(klok);
});
