// fout-1.js (hersteld: F11.1, de punt van de class-selector ontbrak)
// Verwacht: elke klik op de knop telt één bij de teller op de pagina.

const knop = document.querySelector(".plus");
const teller = document.querySelector(".teller");
let aantal = 0;

knop.addEventListener("click", () => {
  aantal++;
  teller.textContent = `${aantal} keer geklikt`;
});
