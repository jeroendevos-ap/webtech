# Labo 10 - JavaScript in de console: zes reeksen en een foutenjacht: modeloplossing

Dit is een mogelijke oplossing van labo 10, niet de enige. Vergelijk ze met je eigen werk: niet om over te nemen, maar om te zien waar jouw werk afwijkt en of dat erg is. Andere namen, een andere volgorde of een andere lus zijn niet fout, zolang het script toont wat de opdracht vraagt en de regels volgt. Een script dat de regels breekt (`var`, `==`, plakwerk met `+`, een `if` zonder accolades, een `console.log` in een functie die iets moest teruggeven) is dat wel. De verwijzingen (10.7, F10.3) zijn naar de syllabus.

## 1. De werkplek

Zie `werkplek/index.html` en `werkplek/js/script.js`. De koppeling is één regel in de `head`: `<script src="js/script.js" defer></script>`. Het pad is relatief, zoals bij een stylesheet. `defer` laat de browser het script pas uitvoeren als de hele pagina gelezen is (10.2). Deze week maakt dat nog geen verschil; vanaf labo 11 wel.

Reflectie: de console toont `Uncaught ReferenceError: consle is not defined`, met rechts `script.js:3`. Het soort is een ReferenceError: je gebruikt een naam die niet bestaat. De melding zegt welke naam, in welk bestand en op welke regel. De regel erboven is nog wel uitgevoerd; het script stopt op de regel met de fout.

Veelgemaakte fouten: `script.js` naast `index.html` in plaats van in de map `js`, zodat het pad niet klopt (in het paneel *Network* staat dan een 404); het `script`-element zonder `defer`; een hoofdletter in de bestandsnaam (`Script.js`), wat op je schijf werkt en op de server niet (F1.6).

## 2. Waarden en rekenen

Zie `waarden/js/script.js`. Elke tussenstap heeft een naam: `urenInEenDag`, `dagenInEenJaar`, `urenInEenJaar`. Latere opdrachten gebruiken de namen van vroegere: de minuten in een decennium vertrekken van `urenInEenJaar`, en de seconden van opdracht 2.4 en 2.5 van `secondenInEenJaar`. Zo staat elk getal één keer in het script. Bijna alles is een `const`: geen enkele waarde wisselt (10.3). `Math.floor` maakt van 28.9 jaar 28 volledige jaren. Voor het stuk "French artist" zoekt het script eerst waar het begint met `indexOf`, en knipt het dan met `slice`; `zin.slice(18, 31)` geeft hetzelfde.

Reflectie: `3.2 * 3` toont `9.600000000000001`. Een computer rekent binair, en 3.2 is binair een breuk die oneindig doorloopt; ergens wordt ze afgekapt. Daarom toon je een bedrag met `toFixed(2)`. `"5" + 5` geeft `"55"`: staat er aan één kant van `+` een string, dan wordt er geplakt. `"5" * 5` geeft `25`: voor `*` bestaat geen betekenis met tekst, dus JavaScript maakt van de string een getal (10.5).

Veelgemaakte fouten: losse getallen in plaats van namen (`console.log(24 * 365)`); de zin geplakt met `+` in plaats van een template literal; aanhalingstekens in plaats van backticks rond een template literal, zodat `${naam}` letterlijk in de console staat; `let` voor waarden die niet wisselen; een komma als decimaalteken (`3,2`); `toFixed` vergeten bij het bedrag; `substr` in plaats van `slice`.

## 3. Beslissen

Zie `beslissen/js/script.js`. Een if-ladder test van boven naar beneden, en de eerste tak die waar is, wint. In 3.1 heeft de derde uitkomst geen voorwaarde nodig: is `a` niet groter en niet kleiner, dan is hij gelijk, en dat is de `else`. In 3.3 krijgt `dag` vooraf de waarde `"onbekend"` en is het een `let`, omdat de `switch` de waarde nog wijzigt. In 3.4 staan de twee tests in een variabele met een naam die als een vraag leest (`isDeelbaarDoor3`); de derde zin combineert ze met `&&`.

Reflectie: zonder `break` loopt de code door in de volgende `case`. Haal je de `break` van `case 3` weg, dan wordt `dag` eerst `"woensdag"` en meteen daarna `"donderdag"`: de console toont donderdag, zonder melding (10.7). Met `a = b` als voorwaarde hangt het af van de declaratie. Is `a` een `const`, dan stopt het script met `TypeError: Assignment to constant variable.` (F10.4): de `const` beschermt je. Is `a` een `let`, dan krijgt `a` de waarde van `b`, en omdat die waarde truthy is, loopt de eerste tak altijd (F10.1). Geen melding, wel een fout antwoord.

Veelgemaakte fouten: `=` of `==` in een voorwaarde; een `if` zonder accolades (F10.9); drie losse `if`-statements in plaats van een ladder, zodat er soms twee zinnen verschijnen; een `break` vergeten; de test op 3 en 5 samen geschreven als `getal % 3 && getal % 5` (dat test of de resten truthy zijn, het omgekeerde van wat je wil: F10.8).

## 4. Lussen

Zie `lussen/js/script.js`. Voor de eerste vier opdrachten heb je de teller zelf nodig, dus is het een klassieke for (10.9). De veelvouden van 5 kan je op twee manieren krijgen: tellen in stappen van vijf (`i += 5`), of tot 100 tellen en testen met `i % 5 === 0`. De som is het telpatroon: een `let` op 0 voor de lus, en `som += i` in de lus. De `while` van 4.5 heeft een voorwaarde die ooit niet meer waar is, omdat `saldo` in elke ronde daalt.

Reflectie: de test op 3 en 5 samen staat eerst. Een veelvoud van 15 is ook een veelvoud van 3. Staat de test op 3 eerst, dan wint die tak, en toont de console voor 15 "Fizz" in plaats van "FizzBuzz". Met `<` in plaats van `<=` toont opdracht 4.1 negenennegentig regels: de lus stopt voor 100 (F10.3).

Veelgemaakte fouten: `<` waar `<=` hoorde, of omgekeerd (F10.3); `som` als `const`, wat een TypeError geeft bij de eerste `+=` (F10.4); `som` in de lus gedeclareerd, zodat ze elke ronde opnieuw op 0 staat; de voorwaarde van 4.3 met `&&` in plaats van `||`; een `while` zonder de regel die `saldo` verlaagt (F10.5).

## 5. Arrays

Zie `arrays/js/script.js`. Wie elk element nodig heeft en geen index, schrijft `for...of`. In 5.2 gebeurt elke wijziging met de method die ervoor dient: `unshift` vooraan, `push` achteraan, en `splice` met de index die `indexOf` geeft om een element weg te halen waarvan je de plaats niet kent. In 5.4 loopt de buitenste lus de drie paren af; de binnenste lus herhaalt het woord zo vaak als het getal zegt. In 5.5 lopen twee tellers in één lus mee.

Reflectie: `const` verhindert dat je de naam `kunstenaars` aan iets anders toewijst. Het verhindert niet dat de array zelf verandert: `push` en `splice` wijzigen de inhoud, de naam wijst nog altijd naar dezelfde array (10.8). `deStijl[deStijl.length]` geeft `undefined`: de indexen lopen van 0 tot 4, en `length` is 5. Dat is F10.3, één ernaast.

Veelgemaakte fouten: `kunstenaars.shift()` om Picasso weg te halen, wat na de `unshift` Monet verwijdert; `splice(1)` zonder tweede argument, wat alles vanaf index 1 weghaalt; `delete kunstenaars[1]`, wat een gat laat; de som van de kwadraten berekend in dezelfde lus als het vullen (werkt, maar de opdracht vroeg een tweede lus over de array); in 5.4 dezelfde naam voor de teller van beide lussen; het gemiddelde zonder `toFixed(1)`.

## 6. Functies

Zie `functies/js/script.js`. Elke functie krijgt wat ze nodig heeft als parameter en geeft haar resultaat terug met `return`. Geen enkele functie toont zelf iets: dat doet de aanroeper. Daardoor kan je `isDeelbaar` gebruiken in een `if`, en `berekenSom(...)` laten volgen door `.toFixed(2)`. `isDeelbaar` heeft geen `if` nodig: de vergelijking levert zelf `true` of `false`. In `maakGroet` beëindigt elke `return` de functie; de laatste regel wordt alleen bereikt als geen van de twee voorwaarden waar was. De arrow function van 6.5 bestaat uit één expressie, dus de accolades en `return` vallen weg (10.11).

Reflectie: `console.log(maakGroet)` toont de tekst van de functie zelf, niet een groet. Zonder haakjes is `maakGroet` de functie; met haakjes is het de aanroep (10.10, F10.11). Zonder `return` toont de console `undefined`: de functie rekent, maar geeft niets terug (F10.7).

Veelgemaakte fouten: `console.log` in de functie in plaats van `return`, zodat `console.log(berekenOppervlakte(2, 3))` eerst 6 en dan `undefined` toont; de parameters vergeten en de waarden in de functie zelf zetten; `if (isDeelbaar(800, 5) === true)`, wat werkt maar dubbel is; een arrow function met accolades en zonder `return` (F10.7); `fizzBuzz` met een lus in de functie, terwijl de lus bij de aanroeper hoort.

## 7. De foutenjacht

Zie `foutenjacht/js`. In elk script staat de herstelling met haar foutnummer in het commentaar bovenaan.

| Script | Melding of symptoom | Diagnose | Foutnummer |
|---|---|---|---|
| fout-1 | `ReferenceError: gebruikersNaam is not defined` | de variabele heet `gebruikersnaam`, met een kleine n | F10.6 |
| fout-2 | geen melding; de console toont "Samen: 78" | twee strings: `+` plakt; eerst omzetten met `Number()` | F10.2 |
| fout-3 | geen melding; na de drie dagen staat er `undefined` | `<=` loopt één index te ver; `<`, of beter `for...of` | F10.3 |
| fout-4 | geen melding; de console toont "Open" | één `=` wijst toe; de voorwaarde is altijd truthy | F10.1 |
| fout-5 | geen melding; de console toont "De btw is undefined euro" | de functie rekent, maar geeft niets terug | F10.7 |
| fout-6 | het tabblad reageert niet meer | de voorwaarde van de `while` blijft altijd waar; `teller--` ontbreekt | F10.5 |

Kijk naar de tweede kolom. Eén script van de zes geeft een rode melding. De vijf andere lopen gewoon, en tonen iets anders dan je verwacht. Daarom volstaat het niet om te wachten op een melding: je vergelijkt wat de console toont met wat je verwachtte, en je kijkt naar de waarden (10.12).
