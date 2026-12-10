// js/script.js - oefening 2: waarden en rekenen (modeloplossing)

// 2.1
const voornaam = "Tim";
const naam = "Peeters";
const woonplaats = "Antwerpen";
console.log(`Hallo, ik ben ${voornaam} ${naam} en ik woon in ${woonplaats}.`);

// 2.2
const urenInEenDag = 24;
const dagenInEenJaar = 365;
const urenInEenJaar = urenInEenDag * dagenInEenJaar;
console.log(`In een jaar zijn er ${urenInEenJaar} uren.`);

// 2.3
const minutenInEenUur = 60;
const jarenInEenDecennium = 10;
const minutenInEenDecennium = minutenInEenUur * urenInEenJaar * jarenInEenDecennium;
console.log(`In een decennium zijn er ${minutenInEenDecennium} minuten.`);

// 2.4
const secondenInEenUur = 60 * minutenInEenUur;
const secondenInEenJaar = secondenInEenUur * urenInEenJaar;
const leeftijdInJaren = 19;
const leeftijdInSeconden = leeftijdInJaren * secondenInEenJaar;
console.log(`Ik ben ongeveer ${leeftijdInSeconden} seconden oud.`);

// 2.5
const aantalSeconden = 912000000;
const aantalJaren = Math.floor(aantalSeconden / secondenInEenJaar);
console.log(`Wie ${aantalSeconden} seconden oud is, is ${aantalJaren} jaar.`);

// 2.6
const basisInCm = 2;
const hoogteInCm = 3;
const oppervlakte = basisInCm * hoogteInCm;
const omtrek = 2 * (basisInCm + hoogteInCm);
console.log(`De oppervlakte is ${oppervlakte} cm².`);
console.log(`De omtrek is ${omtrek} cm.`);

// 2.7
const prijsKoffie = 3.2;
const aantalKoffies = 3;
const totaal = prijsKoffie * aantalKoffies;
console.log(totaal); // 9.600000000000001: see "Onder de motorkap" in chapter 10
console.log(`Totaal: ${totaal.toFixed(2)} euro`);

// 2.8
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
console.log(zin.length);
const begin = zin.indexOf("French");
console.log(zin.slice(begin, begin + "French artist".length));
console.log(zin.replace("famous", "known"));
console.log(zin.toUpperCase());
console.log(zin.includes("dance"));
