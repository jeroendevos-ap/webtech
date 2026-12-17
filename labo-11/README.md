# Labo 11 - De pagina doet iets: zes scripts: modeloplossing

Dit is een mogelijke oplossing van labo 11, niet de enige. Vergelijk ze met je eigen werk: niet om over te nemen, maar om te zien waar jouw werk afwijkt en of dat erg is. Andere namen, een andere lus of een functie meer of minder zijn niet fout, zolang de pagina doet wat de opdracht vraagt en het script de regels volgt. Een script dat de regels breekt (`.style`, `innerHTML`, een `onclick` in de HTML, dezelfde `querySelector` op vijf plaatsen, een interval dat nooit stopt) is dat wel. De verwijzingen (11.4, F11.7) zijn naar de syllabus.

Elk script heeft dezelfde opbouw, van boven naar beneden: de gegevens, de elementen die je vastneemt, de toestand in een `let`, de functies, en onderaan de handlers en wat er bij het laden moet lopen. Wie die volgorde aanhoudt, vindt in elk script meteen zijn weg.

## 1. Koffiebar Stroom: het paneel en de teller

Zie `paneel/js/script.js`. Het paneel is het schakelpatroon van 11.12 in zijn kleinste vorm. `paneel.classList.toggle("open")` schakelt de class en geeft terug of ze er net bij kwam. Dat antwoord gaat in `isOpen`. Eén functie, `werkKnopBij(isOpen)`, schrijft `aria-expanded` en de tekst van de knop; beide handlers roepen ze aan. De handler voor Escape hangt aan `document`, want de toets kan overal op de pagina ingedrukt worden; hij haalt de class weg en meldt de knop dat het paneel dicht is. De teller is 11.7: een `let aantal` buiten de handler, die tussen twee klikken blijft bestaan. Het woord "koffie" of "koffies" kiest een ternary (10.7). `teller.classList.toggle("druk", aantal >= 5)` zet de class zodra de voorwaarde waar is.

Reflectie: de beweging staat in `css/stijl.css`, in de `transition` op `.paneel`. Je script beweegt niets. De regel met `classList.toggle("open")` verandert een class, en omdat `.paneel.open` een andere `transform` heeft, laat de browser de overgang lopen. De toestand "open" is de class op het paneel. Het aantal koffies is de `let aantal` bovenaan het script. De tekst van de knop en `aria-expanded` zijn geen tweede plek voor de toestand: ze worden telkens afgeleid uit het antwoord van `toggle`.

Veelgemaakte fouten: een eigen `let isOpen = false` naast de class, die na Escape niet meer klopt (F11.11); `aria-expanded` vergeten, of alleen bij het openen gezet; de tekst van de knop gelezen om te weten of het paneel open is; `paneel.style.transform` in het script (F11.4); `addEventListener("click", telKoffie())` met haakjes, zodat de teller bij het laden op 1 staat en klikken niets doet (F11.2); de class `druk` gezet met `add` en nooit meer getest.

## 2. Driehonderd vakken

Zie `raster/js/script.js`. De functie `bouwRaster()` doet drie dingen: leegmaken met `replaceChildren()`, 300 keer maak, vul, hang op (11.6), en per vak een willekeurige class. Ze wordt op twee plaatsen gebruikt: als handler van de knop, zonder haakjes, en één keer onderaan het script, met haakjes, zodat het raster er bij het laden al staat. Een `p` zonder tekst is hier in orde: het vak is een kleurvlak, en de CSS geeft het zijn maat.

Reflectie: de grenzen zijn `0` en `kleuren.length - 1`, de eerste en de laatste index. Met `kleuren.length` kiest de functie ook index 4, en daar staat niets: `kleuren[4]` is `undefined`. Het vak krijgt dan de class `undefined`, wat je letterlijk in *Elements* leest: `<p class="undefined">`. Geen enkele regel in de CSS kent die class, dus het vak heeft geen kleur en je ziet de donkere achtergrond van het raster. Geen foutmelding. Dit is F11.10.

Veelgemaakte fouten: de `+ 1` vergeten in het recept, zodat de laatste kleur nooit voorkomt (F11.10); `Math.random()` buiten de lus, zodat alle vakken dezelfde kleur hebben; geen `replaceChildren()`, zodat elke klik 300 vakken toevoegt (F11.5); de kleur gezet met `vak.style.backgroundColor` (F11.4); `bouwRaster()` met haakjes als handler (F11.2); `createElement` zonder `append` (F11.12).

## 3. Het flatgebouw

Zie `flatgebouw/js/script.js`. De ramen staan in de HTML; het script neemt ze vast met `querySelectorAll` en loopt ze af bij elke klik op de deur. Het totaal is het telpatroon van 10.9: een `let totaal = 0` binnen de handler, die bij elke klik opnieuw op nul begint. Stond ze buiten de handler, dan groeide het totaal van klik tot klik. `raam.classList.toggle("vol", bewoners === 5)` zet de class en haalt ze ook weer weg als het raam bij een volgende klik geen vijf bewoners meer telt.

Reflectie: wat je uit de pagina leest, is een string. Lees je achteraf `raam.textContent` en tel je op met `+`, dan plakt JavaScript: het plaatje toont iets als "Aantal bewoners: 0334353134335344". Met `Number(raam.textContent)` wordt het een getal. Dit is F11.3. De eerste manier, optellen terwijl je de getallen maakt, heeft dat probleem niet: het getal is er al voor het tekst wordt.

Veelgemaakte fouten: `querySelector` in plaats van `querySelectorAll`, zodat alleen het eerste raam verandert (F11.9); `totaal` buiten de handler; de class `vol` gezet met `add`, zodat ze bij een volgende klik blijft staan; `willekeurigGetal(0, 5)`, zodat er ramen met nul bewoners zijn; het totaal geschreven zonder de vaste tekst ervoor.

## 4. De leeslijst

Zie `leeslijst/js/script.js`. Dit is het voorbeeld "een lijst die meetelt" van 11.12, met twee arrays in plaats van één. De lus is een klassieke for, omdat je `i` nodig hebt om in `titels` en in `paginas` op dezelfde plaats te kijken. Per boek maakt het script drie elementen: het `li`, de `button` en de `span`. De handler komt op de knop op het moment dat hij gemaakt wordt (11.9). Hij schakelt de class op het `li`, niet op de knop: de CSS kijkt naar `li.gelezen`. De toestand staat op twee plekken, elk voor iets anders: de class `gelezen` per boek, en de twee tellers `aantalGelezen` en `paginasGelezen`. De stand wordt op één plek geschreven, in `toonStand()`, en die functie loopt ook één keer bij het laden.

Reflectie: op de pagina staat het zevende boek met "undefined blz.", want `paginas[6]` bestaat niet. De class `dik` krijgt het niet: `undefined > 400` is `false`. Na een klik zegt de stand "1 van de 7 gelezen, samen NaN bladzijden": een getal plus `undefined` is `NaN`, en daar kom je niet meer van af. Om het boek te tonen moest je geen enkele regel van je script aanpassen, alleen de gegevens. Dat is de winst van de vorm, en het gevaar van twee losse arrays: niets dwingt ze even lang te zijn. Hoofdstuk 12 toont de vorm die dat oplost.

Veelgemaakte fouten: `for...of` over `titels`, en dan zoeken naar de index met `indexOf`; de class `gelezen` op de knop in plaats van op het `li`; het aantal gelezen boeken berekend door de tekst van de stand te lezen; de stand op twee plaatsen geschreven, één keer bij het laden en één keer in de handler, met twee verschillende zinnen (F11.11); `paginasGelezen` alleen verhoogd en nooit verlaagd; de items ook in de HTML gezet (F11.5); de knop zonder `type = "button"`.

## 5. De tweeling

Zie `tweeling/js/script.js`. De functie `toonNieuweRonde()` doet één ronde: elk vak krijgt een kleur en een getal, en daarna vergelijkt ze de twee vakken. De kleur gaat via `vak.dataset.kleur` naar het attribuut `data-kleur`; de CSS heeft per kleur een regel met een attribuutselector (11.5). Dat is hier handiger dan een class: een nieuwe waarde overschrijft de vorige, je hoeft niets weg te halen. De vergelijking leest terug wat er op de pagina staat. De getallen zijn dan strings, maar twee strings vergelijken met `===` is geen probleem. De if-ladder test eerst het geval met allebei, om dezelfde reden als bij FizzBuzz.

Het interval is het patroon van 11.10: `let klok = null` buiten de handlers. De starthandler stopt eerst het vorige interval en start dan een nieuw. De stophandler stopt het.

Reflectie: zonder `clearInterval` voor de `setInterval` lopen er na vijf klikken vijf intervallen. De vakken wisselen vijf keer per halve seconde, in een onregelmatig ritme. *Stop* stopt alleen het laatste interval, want alleen dat nummer staat nog in `klok`; de vier andere zijn onbereikbaar en lopen door tot je de pagina herlaadt. Dit is F11.7.

Veelgemaakte fouten: `setInterval(toonNieuweRonde(), 500)` met haakjes: één ronde bij de klik, en daarna niets (F11.2); `const klok = setInterval(...)` binnen de starthandler, zodat de stophandler het nummer niet kent; de kleur gezet met `vak.style.backgroundColor` (F11.4); `willekeurigGetal(0, kleuren.length)` (F11.10); de melding nooit leeggemaakt, zodat "Zelfde kleur" blijft staan.

## 6. De karmabingo

Zie `karma/js/script.js`. Het script bouwt 35 knoppen in een lus. Elke knop krijgt bij het bouwen zijn waarde in `data-karma`: een positief getal voor goede karma, een negatief voor slechte. Zo zit de waarde en het teken in één gegeven, en staat er niets op het scherm tot de knop omgedraaid wordt. De handler roept `draaiOm(knop)` aan. Die functie leest de waarde met `Number(knop.dataset.karma)`, toont ze zonder teken met `Math.abs`, schakelt de knop uit, zet de class en telt bij de juiste teller. Dan roept ze `toonStand()` aan: de enige plek waar de drie teksten geschreven worden, en de enige plek waar beslist wordt of het spel gedaan is.

Reflectie: de toestand staat op drie soorten plekken. Per knop: de waarde in `data-karma`, omgedraaid of niet in `disabled`, en goed of slecht in de class. Voor het spel: `goedeKarma` en `slechteKarma`, twee `let`-variabelen bovenaan. De score zelf wordt nergens bewaard: ze is altijd `goedeKarma - slechteKarma`, berekend in `toonStand()`. Zo kan ze niet uit de pas lopen. De tekst van de uitslag wordt op één plaats geschreven, in `toonStand()`, in de drie takken van één if-ladder.

Veelgemaakte fouten: rekenen met `knop.dataset.karma` zonder `Number()`, zodat de karma als tekst aangroeit (F11.3); de waarde pas kiezen bij de klik en niet bij het bouwen (het spel lijkt te werken, maar de opdracht vraagt het anders, en met een waarde bij de knop kan je later de hele kaart tonen); de knop niet uitschakelen, zodat één knop tien keer telt; een derde `let score` die apart bijgehouden wordt en op een dag afwijkt (F11.11); `>` in plaats van `>=` bij de grens (F10.3); na het einde van het spel de overige knoppen niet uitschakelen; het getal op de knop bij het bouwen al als tekst gezet en met CSS verborgen.

## Thuis: de foutenjacht

| Pagina | Melding of symptoom | Diagnose | Foutnummer |
|---|---|---|---|
| fout-1 | bij het laden niets; bij de eerste klik `TypeError: Cannot set properties of null (setting 'textContent')` | de selector `"teller"` mist de punt van de class: `querySelector` zoekt een element `<teller>` en vindt niets | F11.1 |
| fout-2 | bij het laden `TypeError: Cannot set properties of null (setting 'textContent')` | de selector klopt; het script loopt voor de `body` gelezen is, want `defer` ontbreekt in `fout-2.html` | F11.1 |
| fout-3 | geen melding; er staat bij het laden al een worp, en klikken doet niets | `werp()` met haakjes: de functie loopt meteen, en `addEventListener` krijgt haar resultaat, `undefined` | F11.2 |
| fout-4 | geen melding; de lijst groeit met drie items per klik | de lijst wordt opnieuw gebouwd zonder ze eerst leeg te maken | F11.5 |
| fout-5 | geen melding; de klok loopt sneller na elke klik op *Start*, en *Stop* stopt ze niet | elke klik start een nieuw interval; het vorige wordt niet gestopt | F11.7 |
| fout-6 | bij het laden `TypeError: knoppen.addEventListener is not a function` | `addEventListener` op de NodeList in plaats van op elk element | F11.9 |

De herstelde versies staan in `foutenjacht/`. Elk herstel is klein: een punt, het woord `defer`, twee haakjes weg, één regel `replaceChildren()`, één regel `clearInterval(klok)`, en een `for...of` rond de handler. Kijk naar het verschil tussen fout-1 en fout-2: dezelfde melding, twee oorzaken. Bij fout-1 komt de melding pas bij de klik, omdat de regel met `textContent` in de handler staat. Bij fout-2 komt ze bij het laden. De plaats en het moment van de melding zeggen waar je moet zoeken. Drie van de zes gevallen geven geen melding: daar is het symptoom op de pagina je enige aanwijzing.

## Thuis: B11.1

Er is geen modeloplossing voor je site. Wat de feedback bekijkt: staat de lijst nog in je HTML (dan staat ze er dubbel, F11.5), wordt ze gebouwd met `createElement` en `append`, staat de toestand van je schakelaar op één plek, en schrijft je script nergens een kleur of een maat.
