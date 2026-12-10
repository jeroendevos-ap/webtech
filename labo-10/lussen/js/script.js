// js/script.js - oefening 4: lussen (modeloplossing)

// 4.1
for (let i = 1; i <= 100; i++) {
  console.log(i);
}

// 4.2
for (let i = 5; i <= 100; i += 5) {
  console.log(i);
}

// 4.3
let som = 0;

for (let i = 1; i < 1000; i++) {
  if (i % 3 === 0 || i % 5 === 0) {
    som += i;
  }
}

console.log(`De som is ${som}`);

// 4.4
for (let i = 1; i <= 100; i++) {
  // the test for both comes first: a multiple of 15 is also a multiple of 3
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// 4.5
const prijsKoffie = 3.2;
let saldo = 50;
let aantalKoffies = 0;

while (saldo >= prijsKoffie) {
  saldo -= prijsKoffie;
  aantalKoffies++;
}

console.log(`${aantalKoffies} koffies, nog ${saldo.toFixed(2)} euro over`);
