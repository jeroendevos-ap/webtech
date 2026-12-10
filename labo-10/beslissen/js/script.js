// js/script.js - oefening 3: beslissen (modeloplossing)

// 3.1
const a = 7;
const b = 12;

if (a > b) {
  console.log("a is groter dan b");
} else if (a < b) {
  console.log("a is kleiner dan b");
} else {
  console.log("a is gelijk aan b");
}

// 3.2
const temperatuur = 21;

if (temperatuur < 5) {
  console.log("Koud. Handschoenen aan.");
} else if (temperatuur > 25) {
  console.log("Warm vandaag. Drink genoeg water.");
} else {
  console.log("Goed weer om te wandelen.");
}

// 3.3
const dagVanDeWeek = 3;
let dag = "onbekend";

switch (dagVanDeWeek) {
  case 1:
    dag = "maandag";
    break;
  case 2:
    dag = "dinsdag";
    break;
  case 3:
    dag = "woensdag";
    break;
  case 4:
    dag = "donderdag";
    break;
  case 5:
    dag = "vrijdag";
    break;
  case 6:
    dag = "zaterdag";
    break;
  case 7:
    dag = "zondag";
    break;
}

console.log(`De waarde van dagVanDeWeek is ${dagVanDeWeek}, dus vandaag is het ${dag}.`);

// 3.4
const getal = 800;
const isDeelbaarDoor3 = getal % 3 === 0;
const isDeelbaarDoor5 = getal % 5 === 0;

console.log(`${getal} is ${isDeelbaarDoor3 ? "" : "niet "}deelbaar door 3`);
console.log(`${getal} is ${isDeelbaarDoor5 ? "" : "niet "}deelbaar door 5`);
console.log(`${getal} is ${isDeelbaarDoor3 && isDeelbaarDoor5 ? "" : "niet "}deelbaar door 3 en door 5`);

// 3.5
const aantal = 3;
const woord = aantal === 1 ? "koffie" : "koffies";
console.log(`${aantal} ${woord}`);
