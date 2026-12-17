// fout-4.js (hersteld: F11.5, de lijst werd opnieuw gebouwd zonder ze eerst leeg te maken)
// Verwacht: de lijst toont drie dranken, ook na tien klikken op de knop.

const dranken = ["Espresso", "Cappuccino", "Chai"];
const lijst = document.querySelector(".dranken");
const toonKnop = document.querySelector(".toon");

function toonKaart() {
  lijst.replaceChildren();

  for (const drank of dranken) {
    const item = document.createElement("li");
    item.textContent = drank;
    lijst.append(item);
  }
}

toonKnop.addEventListener("click", toonKaart);
