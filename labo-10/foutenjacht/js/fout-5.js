// fout-5.js (F10.7: het resultaat werd berekend maar niet teruggegeven)
// Moet tonen: De btw is 21 euro

function berekenBtw(bedrag) {
  const btw = bedrag * 0.21;
  return btw;
}

console.log(`De btw is ${berekenBtw(100)} euro`);
