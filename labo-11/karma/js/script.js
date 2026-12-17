// js/script.js - oefening 6: de karmabingo (modeloplossing)

const aantalKnoppen = 35;
const grens = 20;

const veld = document.querySelector(".veld");
const goedTekst = document.querySelector(".goede-karma");
const slechtTekst = document.querySelector(".slechte-karma");
const uitslag = document.querySelector(".uitslag");
let goedeKarma = 0;
let slechteKarma = 0;

function willekeurigGetal(min, max) {
  // whole number from min up to and including max
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function stopSpel() {
  for (const knop of veld.querySelectorAll("button")) {
    knop.disabled = true;
  }
}

function toonStand() {
  const score = goedeKarma - slechteKarma;

  goedTekst.textContent = `Goede karma: ${goedeKarma}`;
  slechtTekst.textContent = `Slechte karma: ${slechteKarma}`;

  if (score >= grens) {
    uitslag.textContent = "Hoera, je hebt de karmabingo gewonnen!";
    uitslag.classList.add("gewonnen");
    stopSpel();
  } else if (score <= -grens) {
    uitslag.textContent = "Helaas, je hebt de karmabingo verloren.";
    uitslag.classList.add("verloren");
    stopSpel();
  } else {
    uitslag.textContent = `Karmabingo: ${score}`;
  }
}

function draaiOm(knop) {
  const karma = Number(knop.dataset.karma); // dataset always gives a string

  knop.textContent = Math.abs(karma);
  knop.disabled = true;

  if (karma > 0) {
    knop.classList.add("goed");
    goedeKarma += karma;
  } else {
    knop.classList.add("slecht");
    slechteKarma += -karma;
  }

  toonStand();
}

for (let i = 0; i < aantalKnoppen; i++) {
  const knop = document.createElement("button");
  const waarde = willekeurigGetal(1, 10);
  const isGoed = willekeurigGetal(0, 1) === 1;

  knop.type = "button";
  knop.textContent = "?";
  knop.dataset.karma = isGoed ? waarde : -waarde; // the sign says good or bad

  knop.addEventListener("click", () => {
    draaiOm(knop);
  });

  veld.append(knop);
}

toonStand();
