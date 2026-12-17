// fout-2.js (ongewijzigd: de fout zat in fout-2.html, waar defer ontbrak - F11.1)
// Verwacht: de paragraaf toont de koffie van de dag.

const koffies = ["espresso", "cappuccino", "latte"];
const tekst = document.querySelector(".koffie");

tekst.textContent = `Koffie van de dag: ${koffies[1]}`;
