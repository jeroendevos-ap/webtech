// fout-3.js (F10.3: <= liep één index te ver; bij for...of is er geen index om fout te hebben)
// Moet tonen: de drie dagen, en niets anders

const dagen = ["maandag", "woensdag", "vrijdag"];

for (const dag of dagen) {
  console.log(dag);
}
