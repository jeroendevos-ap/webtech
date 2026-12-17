// fout-6.js (hersteld: F11.9, addEventListener werd aangeroepen op de lijst)
// Verwacht: een klik op een drank toont wat je koos.

const knoppen = document.querySelectorAll(".keuzes button");
const keuze = document.querySelector(".keuze");

for (const knop of knoppen) {
  knop.addEventListener("click", () => {
    keuze.textContent = `Je koos ${knop.textContent}`;
  });
}
