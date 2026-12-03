# Den manliga bokcirkeln – design för hemsidan

*2026-12-03*

## Syfte

En hemsida för **Den manliga bokcirkeln**, med mottot *"av män, om män, för män"*.
Den ska visa när nästa träff är, vilka böcker säsongen bjuder på och allt cirkeln
har läst, med cirkelns egna omdömen, och låta besökare sätta betyg. Den ska kännas
som ett mörkt rökrum med humidor och whiskybar (se referensbilden: läderfåtöljer,
mörk boaserad panel, mässing, varmt punktljus, persisk matta) och ha glimten i ögat.

**Mål**
- Vidar kan ändra nästa träff och säsongens böcker snabbt, i en enda fil, direkt på GitHub.
- Alla lästa böcker visas med cirkelns text, omslag och, i förekommande fall, träffbilden.
- Besökare kan sätta 1–5 stjärnor och skriva en kort kommentar per bok.
- Startsidan har stämning: mottot som slår ihop som en knytnävshälsning och ett
  slitet träbord med utspridda polaroidbilder.

**Inte med nu**
- Inloggning, medlemsregister, kalenderintegration.
- Att GitHub importerar betygen (behövs inte, se Betyg).

**Det får inte bli**
- Krångligt att uppdatera (då slutar det göras).
- Seg att ladda på mobilen: originalbilderna är 1–2,7 MB styck.
- Ett hål där vem som helst kan lägga in kod på sidan via en kommentar.

## Approaches

1. **Vanlig HTML/CSS/JS + en innehållsfil `js/innehall.js`** – vald (Vidar gav fria händer).
   Inget byggsteg, går att öppna lokalt, GitHub Pages visar direkt.
2. Jekyll med YAML-data – lättare att läsa, men felbyggen syns inte och är svåra att felsöka.
3. WordPress/Wix – för låst för polaroidbordet och intron, och innehållet måste flyttas.

**Betyg** – övervägt: Supabase (Vidars gratiskvot är slut), Giscus (kräver GitHub-konto,
inga stjärnor), **Google Formulär** – valt av Vidar.

## Vad Vidar har bestämt

- Namn: **Den manliga bokcirkeln**. Motto: **av män, om män, för män**.
- Sidor: Start, Lästa böcker, Medlemmar.
- Start: intro med mottot → nästa träff (datum, klockslag, bok) → säsongens böcker →
  träbord med polaroider (kaffekoppar, snusdosor, askfat med cigarett/cigarr, whiskyglas).
- Lästa böcker: texten från Word-dokumentet, omslag och träffbild bredvid varje bok.
- Medlemmar: bild och kort text per medlem (de flesta kommer in senare).
- Låten (`bilder/ovrigt/Boys' Bookclub.mp3`) och trailern (https://youtu.be/_3SHSb1z-Hs) visas sida vid sida.
- Betyg via Google Formulär; **alla som hittar sidan får betygsätta**.
- Färgtema från referensbilden; stil: humidor och whiskyrum, med humor.

## Design

### Filer
```
index.html             Start
lasta-bocker.html      Lästa böcker
medlemmar.html         Medlemmar
css/stil.css
js/innehall.js         ← DET ENDA VIDAR BEHÖVER ÄNDRA (kommenterat på svenska)
js/sida.js             ritar ut innehållet, intro, polaroider, ljusbord (lightbox)
js/betyg.js            läser/skickar betyg
bilder/bokomslag/<slug>.jpg      hämtade omslag
bilder/webb/...                  nerskalade kopior (originalen ligger kvar orörda)
```

### `js/innehall.js`
Ett objekt `KLUBBEN` med:
- `nastaTraff`: `{ datum: "2026-12-17", tid: "18:30", plats: "...", bok: "Trofé", forfattare: "Gaea Schoeters" }`
- `aktuellSasong`: `"Hösten 2026"` – startsidans lista "Säsongens böcker" visar böckerna med den säsongen.
- `bocker`: lista `{ titel, forfattare, sasong, text, omslag, traffbild }` – alla 31 från dokumentet.
- `medlemmar`: lista `{ namn, bild, text }`.
- `betyg`: `{ formularUrl, falt: { bok, stjarnor, kommentar, namn }, svarCsvUrl }` – tomt tills formuläret finns;
  då döljs betygsdelen snyggt i stället för att gå sönder.

Varje block har en kort kommentar med exempel ovanför. Startsidan räknar själv ut
"om 5 dagar" / "i kväll!" och visar "Datum spikas snart" om datumet passerat.

### Startsidan, uppifrån
1. **Intro (helskärm):** "DEN MANLIGA BOKCIRKELN" tänds som en mässingsskylt. "AV MÄN" glider
   in från vänster och "FÖR MÄN" från höger; de möts med en kort skakning och "OM MÄN" smäller fram i
   mitten, som när knogar möts. Sedan scrollpil nedåt. Med `prefers-reduced-motion` står texten bara still.
2. **Nästa träff:** mässingsinramad ruta som ett gammalt menykort: datum, tid, plats, bok + omslag, nedräkning.
3. **Säsongens böcker:** omslag i rad med titel och författare.
4. **Träbordet:** mörkt, repigt trä i CSS (gradienter + brusfilter) med kaffefläckar. Föremålen är
   egna SVG-illustrationer ovanifrån: kaffekopp, två snusdosor, askfat med cigarr och fimpar (lite rök),
   whiskyglas med is. Ovanpå ligger ~10 polaroider snett utspridda: träffbilder och affischerna.
   Hover lyfter en polaroid; klick öppnar den stort. På mobil blir bordet en smalare hög.
5. **Låten och trailern:** en stilad ljudspelare ("Klubbens hymn") bredvid trailern. Trailern laddas
   från youtube-nocookie först när man klickar (ingen spårning innan dess).

### Lästa böcker
Grupperat per säsong, nyast först. Varje bok: omslag, titel, författare, cirkelns text, träffbilden
som en polaroid (de 9 som finns), snittbetyg med antal röster, de senaste kommentarerna,
och ett litet formulär: stjärnor, kommentar, namn, "Skicka".

### Medlemmar
Kort i "visitkortsstil": foto, namn, text. Först `ledare.JPG` med platshållartext.
Under: "Vill du synas här? Skicka en bild och tre rader till cirkelledaren."

### Betyg (Google Formulär)
- Vidar skapar ett formulär med fyra frågor: **Bok** (kort svar), **Betyg** (linjär skala 1–5),
  **Kommentar** (stycke), **Namn** (kort svar). Ingen e-postinsamling.
- Bok-fältet är fritext, så nya böcker kräver ingen ändring i formuläret; sidan fyller i titeln själv.
- Skicka: sidan postar i bakgrunden till formulärets `formResponse`-adress (fält-id:n `entry.NNN`
  tas från en förifylld länk). Visar "Tack! Syns om några minuter." Om det inte går: länk till formuläret.
- Läsa: svarsarket publiceras som CSV ("Arkiv → Dela → Publicera på webben"). Sidan hämtar CSV:n
  och räknar snitt per bok. Google cachar några minuter.
- Moderering: Vidar raderar rader i arket.
- Säkerhet: all text från arket sätts som text, aldrig som HTML. Riktig CSV-tolkning
  (citattecken, kommatecken och radbrytningar i kommentarer).

### Utseende
- Färger från referensbilden: nästan svart bakgrund (#120e0b), mörk valnöt (#2a1d15), oxblodsläder (#5b2318),
  mässing (#b8893b), krämpapper (#efe4cc), varmt glödljus i hörnen.
- Typsnitt: en tung serif med karaktär för rubriker och en läsvänlig serif för brödtext (Google Fonts).
- Detaljer: mässingslinjer, läderliknande knappar, små skämt i mikrotexten
  (t.ex. sidfot "Ingen kvinna har skadats under läsningen. Däremot ett antal levrar.").

## Lämnas till byggaren (mina beslut, säg till om något är fel)

- **Omslag:** hämtas från Open Library och liknande källor; saknas ett omslag ritas ett eget
  "läderband" med titeln i CSS.
- **Bildstorlekar:** nerskalade kopior (max ~1600 px, ~200–300 kB) med enkla filnamn i `bilder/webb/`.
  Originalen rörs inte.
- **Nästa träff:** platshållaren är *Trofé*, 17 december 18:30. **Vidar fyller i rätt datum och plats.**
- **Säsongen på startsidan:** Hösten 2026 (Kött, Trofé) tills Vidar lägger in våren 2027.
- **Medlemmarna:** bara cirkelledaren med platshållartext tills fler skickar in.
- `lip_sync.mp4` och `Boys' Bookclub.mp4` används inte nu.
- **Publicering:** GitHub Pages (repot är publikt, gratis). Påslaget görs först när Vidar säger till.
- **Kontroll:** skärmdumpar med Playwright i dator- och mobilbredd; ett litet test för CSV-tolken och betygsräkningen.
