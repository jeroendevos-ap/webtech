# Labo 9 - reflecties

Naam: (modeloplossing)

## 1. Strepen

- **De hoek van de tweede kolom op 45deg in plaats van 135deg: wat verandert er?**
  De strepen kantelen de andere kant op. Bij 135deg loopt de gradientlijn naar rechtsonder, dus liggen de strepen er loodrecht op, van linksonder naar rechtsboven ( / ). Bij 45deg loopt de lijn naar rechtsboven en liggen de strepen van linksboven naar rechtsonder ( \ ). Breedte en kleuren blijven gelijk: alleen de richting spiegelt.
- **`repeating-linear-gradient` vervangen door `linear-gradient` in de derde kolom: wat zie je, en waarom?**
  Bovenaan staat nog één zwart blok van 3.5rem, daaronder is de kolom tot onderaan wit. Een gewone `linear-gradient` herhaalt niet: na de laatste stop (7rem) loopt de laatste kleur gewoon door tot het einde van de box. Alleen de `repeating-`-variant begint na de laatste stop opnieuw (8.7).

## 2. Naar Camille Walala

- **Hoeveel elementen staan er in de HTML voor de twaalf rode blokjes, en hoeveel voor de twaalf ruiten?**
  Eén element voor elk: `.blokjes` en `.ruiten`. De blokjes zijn één herhalende gradient, de ruiten twee lagen lijnen op een crème achtergrond. Het aantal blokjes of ruiten hangt alleen af van de hoogte en breedte van de box.
- **De volgorde omgekeerd bij één snipper (`rotate(15deg) translateY(-1rem)`): waar staat hij nu, en waarom?**
  Bijna op dezelfde plaats, maar een klein beetje naar rechts verschoven (ongeveer 0.26rem naar rechts en 0.97rem omhoog in plaats van exact 1rem recht omhoog). Elke transformatie werkt in het assenstelsel dat de vorige achterliet: na `rotate(15deg)` staat de y-as 15 graden gedraaid, dus `translateY(-1rem)` verplaatst schuin langs die gedraaide as in plaats van recht naar boven (8.3).

## 3. Maaklab Linkeroever: inschrijven

- **De query string na het verzenden (alles achter het vraagteken):**
  `naam=Kristof+Michiels&email=kristof%40example.be&telefoon=&postcode=2050&workshop=lasersnijden&aantal=1&ervaring=geen&opmerking=&akkoord=ja`
- **Welke namen herken je erin?**
  Precies de `name`-attributen uit de tabel: naam, email, telefoon, postcode, workshop, aantal, ervaring, opmerking en akkoord. Lege velden reizen mee met een lege waarde (`telefoon=`). Bij de radio buttons gaat alleen de aangevinkte waarde mee, en de checkbox staat er alleen in als hij aangevinkt is. Een spatie wordt `+` en de `@` wordt `%40` (URL-codering, 9.2).
- **Zonder `name` op één veld: wat ontbreekt er?**
  Dat veld verdwijnt volledig uit de query string. Er staat geen sleutel en geen waarde: de bezoeker vulde het in, maar het wordt niet verzonden. Er volgt ook geen foutmelding, de gegevens zijn gewoon weg (F9.5).
- **Zonder `required` op Naam, met een leeg veld: wat doet de browser, en wat zegt dat over validatie in de browser?**
  De browser verzendt zonder protest met `naam=` (`minlength` wordt niet gecontroleerd op een leeg veld). Wie DevTools opent, kan dus elke controle in de browser uitschakelen. Validatie in de browser is een gemak voor de bezoeker, geen beveiliging: de server moet alles opnieuw controleren (F9.8).

## 4. Filmhuis Dok: aanmelden

- **`:invalid` in plaats van `:user-invalid`: wat zie je nog vóór je iets typte, en hoe heet dat?**
  Meteen bij het laden staan beide velden in de foutstaat (rode rand, rood label, foutmelding zichtbaar), omdat een leeg `required`-veld al ongeldig is. De bezoeker krijgt dus een fout voor hij iets gedaan heeft: dat is voortijdige validatie (*premature validation*), F9.6. `:user-invalid` wacht tot de bezoeker het veld heeft ingevuld en verlaten.
- **Een fout veld krijgt een kleur, een dikkere rand en een zin: waarom drie signalen?**
  Kleur alleen is niet genoeg: wie kleurenblind is of een slecht scherm heeft, ziet geen verschil tussen de gewone lijnkleur en de foutkleur (WCAG 1.4.1, 7.8). De dikkere rand is een vormsignaal dat niet van kleur afhangt. De zin zegt wat er fout is en hoe je het oplost, iets wat kleur en rand nooit kunnen.
- **`outline: none` op de velden: wat ben je kwijt als je door het formulier tabt?**
  Je ziet niet meer welk veld de focus heeft. Iemand die alleen het toetsenbord gebruikt, typt dan blind: je weet niet waar je tekst terechtkomt (F9.7, WCAG 2.4.7).

## 5. Dierenasiel Zonnehoek: vragen en menu

- **Escape en een klik naast het menu sluiten het: wie doet dat, en waar staat die code?**
  De browser doet dat zelf. Een element met het attribuut `popover` (standaard `popover="auto"`) krijgt *light dismiss*: Escape of een klik buiten het element sluit het. Die code staat niet in de pagina maar in de browser. Het enige wat in de HTML staat, zijn `popover` op de nav en `popovertarget="menu"` op de knop (8.8).
- **Je opent een tweede vraag: wat gebeurt er met de eerste, en welk attribuut regelt dat?**
  De eerste sluit vanzelf. Alle `details`-elementen hebben dezelfde `name="vragen"`, waardoor ze een exclusieve groep vormen, zoals radio buttons: er staat er maar één tegelijk open.
- **Met het toetsenbord: bereik je de knop, de links en de vragen, en wat doen Enter en de spatiebalk op een vraag?**
  Ja. Op een smal scherm bereik je de menuknop, en de links pas als het menu open is (een gesloten popover is `display: none` en dus niet focusbaar). Op een breed scherm bereik je de links meteen. Elke `summary` is focusbaar en toont de focusring. Enter en de spatiebalk klappen een vraag open of dicht (F8.9).

## Thuis: B8.1 (platform-element) en B9.1 (met AI of zonder AI)

Welke route koos je? Welk platform-element gebruikt je site? Wat gebeurt er nog niet met je formulier? Bij de AI-route: prompt en onbewerkte output staan in `site/review/`, en dit corrigeerde ik (met verwijzing naar de sectie of het foutnummer):

1. 
2. 
3. 
