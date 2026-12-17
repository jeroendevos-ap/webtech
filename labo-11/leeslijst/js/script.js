// js/script.js - oefening 4: de leeslijst (modeloplossing)
// Two arrays that belong together through the index: titels[0] has paginas[0] pages.

const titels = ["Het verdriet van België", "De helaasheid der dingen", "Wil", "Het smelt", "Oorlog en terpentijn", "De engelenmaker"];
const paginas = [744, 208, 336, 480, 336, 432];

const lijst = document.querySelector(".boeken");
const stand = document.querySelector(".stand");
let aantalGelezen = 0;
let paginasGelezen = 0;

function toonStand() {
  stand.textContent = `${aantalGelezen} van de ${titels.length} gelezen, samen ${paginasGelezen} bladzijden`;
}

for (let i = 0; i < titels.length; i++) {
  const item = document.createElement("li");

  const knop = document.createElement("button");
  knop.type = "button";
  knop.textContent = titels[i];

  const aantal = document.createElement("span");
  aantal.classList.add("paginas");
  aantal.textContent = `${paginas[i]} blz.`;

  if (paginas[i] > 400) {
    item.classList.add("dik");
  }

  knop.addEventListener("click", () => {
    const isGelezen = item.classList.toggle("gelezen");

    if (isGelezen) {
      aantalGelezen++;
      paginasGelezen += paginas[i];
    } else {
      aantalGelezen--;
      paginasGelezen -= paginas[i];
    }

    toonStand();
  });

  item.append(knop, aantal);
  lijst.append(item);
}

toonStand();
