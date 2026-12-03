# Den manliga bokcirkeln

Hemsidan för bokcirkeln. *Av män, om män, för män.*

Sidorna är Start (`index.html`), Lästa böcker (`lasta-bocker.html`) och Medlemmar (`medlemmar.html`).

## Ändra innehållet

Allt du behöver ändra ligger i **`js/innehall.js`**. Öppna filen på GitHub, klicka på pennan,
ändra och tryck **Commit changes**. Sidan uppdateras efter någon minut.

- **Nästa träff:** `nastaTraff`. Datum skrivs `2026-12-17` och tid `18:30`. Boken ska stavas
  som i boklistan, annars visas inget omslag.
- **Säsongens böcker:** ändra `aktuellSasong`, till exempel `"Våren 2027"`. Lägg sedan till
  böckerna längst ner i `bocker` med samma säsong.
- **Ny bok:** kopiera ett block `{ ... }` i `bocker`. Hittar du inget omslag kan du lämna
  `omslag: ""`, så ritas ett läderband med titeln.
- **Medlemmar:** kopiera ett block i `medlemmar`.
- **Bordet på startsidan:** `bordet` är polaroiderna.

Tre regler: text står inom "citattecken", varje block slutar med kommatecken, och tecknen
`{ } [ ]` ska vara kvar.

## Betyg

1. Lägg länken till Google-formuläret i `formular.url` i `js/innehall.js`. Då dyker knappen
   "Sätt ditt betyg" upp under varje bok.
2. Vill du att boken fylls i automatiskt: ta en förifylld länk från formuläret och skriv in
   fält-id:t (till exempel `entry.123456789`) i `formular.bokFalt`.
3. När du vill visa nya betyg på sidan: be Claude **"synka betygen"**. Claude läser svarsarket
   och skriver om `js/betyg.js`.

## Nya bilder

Lägg originalen i rätt mapp under `bilder/` och kör

```bash
python3 verktyg/forbered_bilder.py
```

Skriptet gör lätta kopior i `bilder/webb/`, som är de som sidan använder. Originalen rörs inte.
Bokomslag hämtas med `verktyg/hamta_omslag.py "Titel|Författare"`.

## Mappar

```
index.html, lasta-bocker.html, medlemmar.html   sidorna
css/stil.css                                    utseendet
js/innehall.js                                  ← innehållet du ändrar
js/betyg.js                                     betygen (skrivs vid synk)
js/logik.js, js/sida.js, js/rekvisita.js        maskineriet
bilder/                                         originalbilder (logga, bokomslag, träffar, medlemmar, övrigt)
bilder/webb/                                    lätta kopior som sidan visar
verktyg/                                        skript för bilder och omslag
tests/                                          tester (npm test)
```

## Publicera

Sidan publiceras gratis med GitHub Pages: **Settings → Pages → Deploy from a branch**, välj
grenen och mappen `/ (root)`. Adressen blir `https://vidarru.github.io/manligbokklubb/`.

## Testa lokalt

```bash
python3 -m http.server 8000
```

Öppna sedan http://localhost:8000. Testerna körs med `npm test`.
