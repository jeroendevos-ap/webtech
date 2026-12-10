// js/script.js - oefening 6: functies (modeloplossing)

// 6.1
function berekenOppervlakte(basis, hoogte) {
  return basis * hoogte;
}

console.log(berekenOppervlakte(2, 3));
console.log(berekenOppervlakte(4.5, 2));

// 6.2
function isDeelbaar(getal, deler) {
  return getal % deler === 0;
}

if (isDeelbaar(800, 5)) {
  console.log("800 is deelbaar door 5");
}

// 6.3
function maakGroet(voornaam, uur) {
  if (uur < 12) {
    return `Goedemorgen, ${voornaam}`;
  } else if (uur < 18) {
    return `Goedemiddag, ${voornaam}`;
  }
  return `Goedenavond, ${voornaam}`;
}

console.log(maakGroet("Tim", 9));
console.log(maakGroet("Tim", 14));
console.log(maakGroet("Tim", 20));

// 6.4
function berekenSom(getallen) {
  let som = 0;

  for (const getal of getallen) {
    som += getal;
  }

  return som;
}

console.log(berekenSom([3.2, 2.8, 4.5]).toFixed(2));

// 6.5
const isDeelbaarKort = (getal, deler) => getal % deler === 0;

console.log(isDeelbaarKort(800, 3));

// 6.6
function fizzBuzz(getal) {
  if (getal % 3 === 0 && getal % 5 === 0) {
    return "FizzBuzz";
  } else if (getal % 3 === 0) {
    return "Fizz";
  } else if (getal % 5 === 0) {
    return "Buzz";
  }
  return getal;
}

for (let i = 1; i <= 15; i++) {
  console.log(fizzBuzz(i));
}
