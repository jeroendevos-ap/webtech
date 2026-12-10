// js/script.js - oefening 5: arrays (modeloplossing)

// 5.1
const deStijl = ["Theo van Doesburg", "Piet Mondriaan", "Bart van der Leck", "Gerrit Rietveld", "Georges Vantongerloo"];

for (const kunstenaar of deStijl) {
  console.log(kunstenaar);
}

// 5.2
const kunstenaars = ["Pablo Picasso", "Amedeo Modigliani", "Edouard Manet"];

kunstenaars.unshift("Claude Monet");
kunstenaars.splice(kunstenaars.indexOf("Pablo Picasso"), 1);
kunstenaars.splice(kunstenaars.indexOf("Amedeo Modigliani"), 1);
kunstenaars.push("Edgar Degas");

console.log(kunstenaars.join(", "));

// 5.3
const kwadraten = [];

for (let i = 1; i <= 20; i++) {
  kwadraten.push(i * i);
}

let somKwadraten = 0;

for (const kwadraat of kwadraten) {
  somKwadraten += kwadraat;
}

console.log(`${kwadraten.length} kwadraten, samen ${somKwadraten}`);

// 5.4
const juichen = [[3, "hoera"], [2, "joehoe"], [4, "hehe"]];

for (const paar of juichen) {
  const aantalKeer = paar[0];
  const woord = paar[1];

  for (let i = 0; i < aantalKeer; i++) {
    console.log(woord);
  }
}

// 5.5
const scores = [14, 8, 17, 9, 12, 10];
let aantalGeslaagd = 0;
let somScores = 0;

for (const score of scores) {
  somScores += score;
  if (score >= 10) {
    aantalGeslaagd++;
  }
}

const gemiddelde = somScores / scores.length;
console.log(`${aantalGeslaagd} van de ${scores.length} geslaagd, gemiddelde ${gemiddelde.toFixed(1)}`);
