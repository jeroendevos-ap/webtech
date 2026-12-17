// js/script.js - oefening 3: het flatgebouw (modeloplossing)

const ramen = document.querySelectorAll(".raam");
const deur = document.querySelector(".deur");
const plaatje = document.querySelector(".plaatje");

function willekeurigGetal(min, max) {
  // whole number from min up to and including max
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

deur.addEventListener("click", () => {
  let totaal = 0;

  for (const raam of ramen) {
    const bewoners = willekeurigGetal(1, 5);

    raam.textContent = bewoners;
    raam.classList.toggle("vol", bewoners === 5);
    totaal += bewoners;
  }

  plaatje.textContent = `Aantal bewoners: ${totaal}`;
});
