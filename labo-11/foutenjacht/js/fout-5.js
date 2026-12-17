// fout-5.js (hersteld: F11.7, elke klik startte een nieuw interval)
// Verwacht: de klok telt één seconde per seconde, hoe vaak je ook op Start klikt,
// en Stop stopt ze.

const stand = document.querySelector(".stand");
const startKnop = document.querySelector(".start");
const stopKnop = document.querySelector(".stop");
let seconden = 0;
let klok = null;

function telSeconde() {
  seconden++;
  stand.textContent = `${seconden} s`;
}

startKnop.addEventListener("click", () => {
  clearInterval(klok);
  klok = setInterval(telSeconde, 1000);
});

stopKnop.addEventListener("click", () => {
  clearInterval(klok);
});
