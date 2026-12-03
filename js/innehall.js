/* ==========================================================================
   DEN MANLIGA BOKCIRKELN – innehållet på hemsidan
   --------------------------------------------------------------------------
   Det här är den enda filen du behöver ändra. Ändra direkt på GitHub:
   klicka på pennan, ändra, och tryck "Commit changes". Sidan uppdateras
   efter någon minut.

   Tre regler så att inget går sönder:
     1. Text står inom "citattecken".
     2. Varje rad i en lista slutar med kommatecken.
     3. Rör inte tecknen  { } [ ]  om du inte vet vad du gör.
   ========================================================================== */

var KLUBBEN = {

  // ----- NÄSTA TRÄFF -------------------------------------------------------
  // datum skrivs ÅÅÅÅ-MM-DD och tid TT:MM. bok måste stavas som i boklistan
  // nedan för att omslaget ska visas.
  nastaTraff: {
    datum: "2026-12-17",
    tid: "18:30",
    plats: "Meddelas i WhatsApp-gruppen",
    bok: "Trofé",
  },

  // ----- SÄSONGENS BÖCKER --------------------------------------------------
  // Startsidan visar alla böcker i boklistan som har den här säsongen.
  // Ny säsong? Ändra här och lägg till böckerna i boklistan längst ner.
  aktuellSasong: "Hösten 2026",

  // ----- GOOGLE-FORMULÄRET FÖR BETYG ---------------------------------------
  // Länken visas överst på sidan Lästa böcker. Lämna "" så döljs den.
  formular: {
    url: "https://forms.gle/TNbEHh5ta4wLaHeS8",
  },

  // ----- HYMNEN, MUSIKVIDEON OCH TRAILERN ----------------------------------
  media: {
    lat: "bilder/webb/ovrigt/boys-bookclub.mp3",
    musikvideo: {
      video: "bilder/webb/ovrigt/boys-bookclub.mp4",
      bild: "bilder/webb/ovrigt/boys-bookclub-poster.jpg",
      text: "Boys' Bookclub – musikvideon",
    },
    trailerYoutubeId: "_3SHSb1z-Hs",
  },

  // ----- MEDLEMMAR ---------------------------------------------------------
  // Ny medlem: kopiera ett block { ... }, lägg bilden i bilder/medlemmar/
  // och kör verktyg/forbered_bilder.py (eller be Claude göra det).
  medlemmar: [
    {
      namn: "Cirkelledaren",
      roll: "Grundare, ordförande och självutnämnd smakdomare",
      bild: "bilder/webb/medlemmar/ledare.jpg",
      text: "Startade cirkeln hösten 2022 för att män också behöver ett ställe att prata om känslor – helst via någon annans roman. Har läst alla böcker. Nästan.",
    },
  ],

  // ----- BORDET PÅ STARTSIDAN ----------------------------------------------
  // Polaroiderna som ligger utspridda. bild = foto, video = filmklipp
  // (bild används då som stillbild). text = handskriven rad under bilden.
  bordet: [
    { bild: "bilder/webb/traffar/javla-karlar.jpg", text: "Jävla karlar, vår 2024" },
    { bild: "bilder/webb/ovrigt/affisch3.jpg", text: "Inspirationsbild" },
    { bild: "bilder/webb/ovrigt/lip-sync-poster.jpg", video: "bilder/webb/ovrigt/lip-sync.mp4", loop: true, text: "Bevis" },
    { bild: "bilder/webb/traffar/dunner-kreuger-effekten.jpg", text: "Dunning-Kruger, ht 2022" },
    { bild: "bilder/webb/logga/manlig-bokklubb.jpg", text: "Chad reading" },
    { bild: "bilder/webb/traffar/sallskapet-for-ofrivilliga-drommare.jpg", text: "Drömmarna, vt 2023" },
    { bild: "bilder/webb/ovrigt/boys-bookclub-poster.jpg", video: "bilder/webb/ovrigt/boys-bookclub.mp4", text: "Boys' Bookclub – musikvideon" },
    { bild: "bilder/webb/logga/affisch-nuvarande.jpg", text: "Svaret är JA." },
    { bild: "bilder/webb/traffar/starship-troopers.jpg", text: "Starship troopers. Givakt!" },
    { bild: "bilder/webb/ovrigt/affisch2.jpg", text: "Så går en träff till" },
    { bild: "bilder/webb/traffar/mansklubben.jpg", text: "Mansklubben – första träffen" },
    { bild: "bilder/webb/ovrigt/affisch1.jpg", text: "Ben- och bokdag" },
    { bild: "bilder/webb/logga/bok.jpg", text: "Han läser. Med oss." },
    { bild: "bilder/webb/ovrigt/bakgrund-1.jpg", text: "Drömbiblioteket" },
  ],

  // ----- BOKLISTAN ---------------------------------------------------------
  // Allt cirkeln läst och läser. Ordningen spelar ingen roll – sidan sorterar per säsong.
  // omslag = bild i bilder/bokomslag/ (saknas den ritas ett läderomslag).
  // traffbild = foto från träffen (valfritt).
  bocker: [

    // ---------- Hösten 2022 ----------
    {
      titel: "Mansklubben",
      forfattare: "Leonard Michaels",
      sasong: "Hösten 2022",
      text: "En klassiker från 80-talet. Vad ska egentligen män göra när deras feministiska fruar bildar kvinnogrupper? Bilda en mansgrupp såklart. Men vad gör egentligen män tillsammans? Förstör saker visar det sig.",
      omslag: "bilder/bokomslag/mansklubben.jpg",
      traffbild: "bilder/webb/traffar/mansklubben.jpg"
    },
    {
      titel: "Riv alla tempel",
      forfattare: "Henrik Bromander",
      sasong: "Hösten 2022",
      text: "En fantastisk bok om gym och kroppsbyggarkulturen. Mörk manlighet när den är som bäst, där du vet att allt kommer gå åt helvete men ändå inte kan sluta läsa. När du lagt boken ifrån dig så måste du ställa dig själv frågan: Jag kanske ändå skulle börja ta och skjuta lite anabola?",
      omslag: "bilder/bokomslag/riv-alla-tempel.jpg",
      traffbild: "bilder/webb/traffar/riv-alla-tempel.jpg"
    },
    {
      titel: "Dunning-Kruger-effekten",
      forfattare: "Andrés Stoopendaal",
      sasong: "Hösten 2022",
      text: "Är du för dum för att förstå vad du talar om, eller är du för smart för att veta att du inget har att säga? Kanske är detta en modern klassiker där man inte vet om boken är smart eller korkad. Fylld med subtila samtidsreferenser för den som är skicklig på att nysta.",
      omslag: "bilder/bokomslag/dunning-kruger-effekten.jpg",
      traffbild: "bilder/webb/traffar/dunner-kreuger-effekten.jpg"
    },

    // ---------- Våren 2023 ----------
    {
      titel: "Unge Mungo",
      forfattare: "Douglas Stuart",
      sasong: "Våren 2023",
      text: "Mörkläsning om att växa upp i riktig underklassmisär i en gammal arbetarstad på dekis samtidigt som du upptäcker att du är gay. Vad fan gör man när det redan är kört från början?",
      omslag: "bilder/bokomslag/unge-mungo.jpg",
      traffbild: "bilder/webb/traffar/den-unge-mungo.jpg"
    },
    {
      titel: "Sällskapet för ofrivilliga drömmare",
      forfattare: "José Eduardo Agualusa",
      sasong: "Våren 2023",
      text: "En bok där gränsen mellan dröm och verklighet flyter samman. Utspelar sig i både Afrika och Sydamerika i en långsam och mysig berättarstil.",
      omslag: "bilder/bokomslag/sallskapet-for-ofrivilliga-drommare.jpg",
      traffbild: "bilder/webb/traffar/sallskapet-for-ofrivilliga-drommare.jpg"
    },

    // ---------- Hösten 2023 ----------
    {
      titel: "Underkastelse",
      forfattare: "Michel Houellebecq",
      sasong: "Hösten 2023",
      text: "En av den samtida legendarens bästa böcker. Muslimska brödraskapet vinner presidentvalet i Frankrike och samhället islamiseras långsamt. Men som vanligt i Houellebecqs romaner handlar den mest om en medelålders man som börjar tvivla på sin egen potens och meningen med livet.",
      omslag: "bilder/bokomslag/underkastelse.jpg"
    },
    {
      titel: "Ett paraply för denna dag",
      forfattare: "Wilhelm Genazino",
      sasong: "Hösten 2023",
      text: "Hur tillbringar du dina dagar när du inte har några mål i livet och inte orkar arbeta? Går du tusen mil i någon annans skor, eller går du bara in skor?",
      omslag: "bilder/bokomslag/ett-paraply-for-denna-dag.jpg",
      traffbild: "bilder/webb/traffar/ett-paraply-for-denna-dag.jpg"
    },
    {
      titel: "Starship troopers",
      forfattare: "Robert A. Heinlein",
      sasong: "Hösten 2023",
      text: "En science fiction-klassiker från 50-talet. Stor igenkänningsfaktor om du har gjort lumpen. Låt dig inte avskräckas om du inte läst science fiction tidigare, boken är fylld med funderingar och reflektioner om tidslös moral och samtidsbetraktelser om politik, uppfostran och utbildning.",
      omslag: "bilder/bokomslag/starship-troopers.jpg",
      traffbild: "bilder/webb/traffar/starship-troopers.jpg"
    },

    // ---------- Våren 2024 ----------
    {
      titel: "Tritonus",
      forfattare: "Kjell Westö",
      sasong: "Våren 2024",
      text: "Två äldre män som famlar i sina försök att bli vänner. Härliga miljöskildringar av den finländska skärgården, musik och mat. Mysig läsning med behagligt tempo.",
      omslag: "bilder/bokomslag/tritonus.jpg"
    },
    {
      titel: "Den store Blondino",
      forfattare: "Sture Dahlström",
      sasong: "Våren 2024",
      text: "Sture Dahlströms klassiker som retade upp Sverige på 70-talet. Avantgardism, gubbsnusk och groteska sexskildringar. En bok där man aldrig riktigt vet om huvudpersonen hallucinerar eller briljerar. Galenskap som man skrattar högt av men stundtals blir det för mycket.",
      omslag: "bilder/bokomslag/den-store-blondino.jpg"
    },
    {
      titel: "Jävla karlar",
      forfattare: "Andrev Walden",
      sasong: "Våren 2024",
      text: "En bok om pappor eller snarare frånvaron av dem. Om du inte läste denna Augustprisbelönade bok när den kom så måste du absolut göra det nu. Framförallt om du hade en strulig relation till din pappa när du växte upp.",
      omslag: "bilder/bokomslag/javla-karlar.jpg",
      traffbild: "bilder/webb/traffar/javla-karlar.jpg"
    },
    {
      titel: "Ingenmansland",
      forfattare: "Gunnar Ardelius",
      sasong: "Våren 2024",
      text: "Boken ska handla om manlighet i kris i samtiden. Men tyvärr är det bara lösryckta funderingar som aldrig går in på djupet. Boken blev snabbt glömd av oss.",
      omslag: "bilder/bokomslag/ingenmansland.jpg"
    },

    // ---------- Sommaren 2024 ----------
    {
      titel: "Häng City",
      forfattare: "Mikael Yvesand",
      sasong: "Sommaren 2024",
      text: "En på ytan saklig bok om tre unga Luleågrabbar, där man mellan raderna hittar en drömlik deckare, och till slut ifrågasätter allt. Fantastisk bok med mycket nostalgikänsla. Den lyckas fylla en med känslan man hade inför ett långt sommarlov där man har all tid att slösa på vad som helst utan krav.",
      omslag: "bilder/bokomslag/hang-city.jpg"
    },

    // ---------- Hösten 2024 ----------
    {
      titel: "Synd",
      forfattare: "Andrew McMillan",
      sasong: "Hösten 2024",
      text: "Tre generationer män i en familj i Barnsley, en gammal gruvstad i norra England där gruvorna är nedlagda sedan länge. Farfar minns gruvan, barnen har försökt hitta sin plats i det som blev kvar, och barnbarnet Simon jobbar på callcenter och gör dragshower. Vad blir egentligen kvar av manligheten när jobbet den byggdes kring försvinner?",
      omslag: "bilder/bokomslag/synd.jpg"
    },
    {
      titel: "Vän av ordning",
      forfattare: "Henrik Bromander",
      sasong: "Hösten 2024",
      text: "Uppföljaren till Riv alla tempel, som vi läste hösten 2022. Den här gången är det Joel, en ganska vanlig datakille från Skurup, som sjunker in i skärmen och blir nättroll. Och vad hade han för val egentligen? Kan inte få en tjej så måste bli ihop med en gold digger från Thailand. Kan inte hitta ett sammanhang med sin vänsterfamilj så kan jag lika gärna gå och bli Sverigedemokrat.  Samma sak som förra gången: du vet att det kommer gå åt helvete men kan ändå inte sluta läsa.",
      omslag: "bilder/bokomslag/van-av-ordning.jpg",
      traffbild: "bilder/webb/traffar/van-av-ordning.jpg"
    },
    {
      titel: "Jägarna på Karinhall",
      forfattare: "Carl-Henning Wijkmark",
      sasong: "Hösten 2024",
      text: "Wijkmarks debutroman från 1972 och en svensk kultklassiker. Året är 1936, Berlin-OS pågår och Göring håller sin årliga jaktfest på Karinhall. Det äts vilt, dricks vin och festas hårt medan storpolitiken avgörs i bakgrunden. Det som verkligen fastnade efteråt var väl de groteska sexscenerna och Görings darrande kroppshydda. En grotesk satir om nazismen där man skrattar fast man kanske inte borde.",
      omslag: "bilder/bokomslag/jagarna-pa-karinhall.jpg"
    },

    // ---------- Våren 2025 ----------
    {
      titel: "Nickelpojkarna",
      forfattare: "Colson Whitehead",
      sasong: "Våren 2025",
      text: "Elwood är en skötsam svart tonåring i 60-talets Florida som oskyldigt döms och hamnar på Nickel Academy, en uppfostringsanstalt där pojkar misshandlas och ibland bara försvinner. Skolan är påhittad men bygger på en verklig anstalt. Pulitzerpriset och mörkläsning av det tyngre slaget. Hur håller man fast vid sin värdighet när hela systemet är emot en?",
      omslag: "bilder/bokomslag/nickelpojkarna.jpg"
    },
    {
      titel: "Samlaren",
      forfattare: "John Fowles",
      sasong: "Våren 2025",
      text: "En klassiker från 60-talet. Frederick är en blyg kontorist som samlar på fjärilar, och när han vinner på tipset bestämmer han sig för att samla på något annat: konststudenten Miranda, som han kidnappar och låser in i en källare. Först får vi hans version, sedan hennes. Obehaglig läsning där du kanske kommer på dig själv med att förstå honom lite för bra.",
      omslag: "bilder/bokomslag/samlaren.jpg"
    },
    {
      titel: "Hummelhonung",
      forfattare: "Torgny Lindgren",
      sasong: "Våren 2025",
      text: "Två bröder i en avfolkad by i Norrlands inland som har hatat varandra i hela sitt liv. Nu är båda svårt sjuka, bor i var sitt hus och väntar på att den andra ska dö först. Mitt i det dyker en kvinna upp och blir kvar hos dem. Mörkt, groteskt och oväntat roligt. Fick Augustpriset 1995.",
      omslag: "bilder/bokomslag/hummelhonung.jpg"
    },

    // ---------- Sommaren 2025 ----------
    {
      titel: "Gräspojken",
      forfattare: "Christer Lundberg",
      sasong: "Sommaren 2025",
      text: "Kalle är tolv år och bor i Majorna i Göteborg på 80-talet. När mamma åker till Indien och pappa tappar greppet börjar han odla cannabis i pojkrummet, och snart driver han en växande knarkverksamhet. En burlesk skröna av radiorösten Christer Lundberg där man skrattar och skäms lite på samma gång.",
      omslag: "bilder/bokomslag/graspojken.jpg"
    },

    // ---------- Hösten 2025 ----------
    {
      titel: "Autisterna",
      forfattare: "Stig Larsson",
      sasong: "Hösten 2025",
      text: "Stig Larssons debutroman från 1979 och en kultklassiker. En man utan moral eller karaktär driver runt i europeiska städer som alla ser likadana ut och träffar människor som kommer och går. Inget av det han väljer verkar spela någon roll. Vad händer med en människa som kan vara vem som helst?",
      omslag: "bilder/bokomslag/autisterna.jpg"
    },
    {
      titel: "Paradiset",
      forfattare: "Abdulrazak Gurnah",
      sasong: "Hösten 2025",
      text: "Gurnah fick Nobelpriset 2021, och det här är kanske hans mest kända bok. Tolvårige Yusuf lämnas hos sin rike ”farbror” Aziz vid den östafrikanska kusten och förstår så småningom att han är pant för pappans skulder. Han följer med på handelsresor in i landet, precis när européerna börjar ta över. En uppväxtroman som är både äventyr och kolonialhistoria. #WeAreYusuf! #NoBlackFace!",
      omslag: "bilder/bokomslag/paradiset.jpg"
    },
    {
      titel: "Våran pojke",
      forfattare: "Mikael Yvesand",
      sasong: "Hösten 2025",
      text: "Yvesands uppföljare till Häng City, som vi läste sommaren 2024. Johan har en helt vanlig uppväxt med lagom udda kompisar och glider genom skolan utan att fundera särskilt mycket på någonting. Sen begår han ett vansinnesdåd som ingen kan förklara, inte ens han själv. Samma roliga språk som i Häng City, fast med en becksvart botten. Fick Sveriges Radios romanpris 2026.",
      omslag: "bilder/bokomslag/varan-pojke.jpg"
    },

    // ---------- Våren 2026 ----------
    {
      titel: "Berömda män som varit i Sunne",
      forfattare: "Göran Tunström",
      sasong: "Våren 2026",
      text: "Augustpriset 1998 och den sista roman Tunström gav ut. Stellan, som en gång drev affär i Sunne och nu är sjuk, ska skriva en artikelserie om berömda män som besökt orten. Samtidigt minns han en septemberkväll för trettio år sedan, när konstnären Harald fyllde femtio och en astronaut dök upp, bokstavligen från rymden. En stor och varm Värmlandsskröna.",
      omslag: "bilder/bokomslag/beromda-man-som-varit-i-sunne.jpg"
    },
    {
      titel: "17 juni",
      forfattare: "Alex Schulman",
      sasong: "Våren 2026",
      text: "Vidar är avstängd från sitt jobb som lärare och misstänks för att ha misshandlat en elev. Bland sin döda pappas saker hittar han numret till familjens gamla sommarställe, ringer upp, och pappa svarar. Det är den 17 juni 1986. Vad skulle du själv fråga om du kunde ringa in i din egen barndom?",
      omslag: "bilder/bokomslag/17-juni.jpg"
    },
    {
      titel: "Tidstillflykt",
      forfattare: "Georgi Gospodinov",
      sasong: "Våren 2026",
      text: "Internationella Bookerpriset 2023. Den mystiske Gaustin öppnar en klinik för alzheimerpatienter där varje våning är inredd som ett eget decennium, så att de kan leva i den tid de minns. Snart vill friska människor också in, och till slut röstar hela Europa om vilket årtionde man ska flytta tillbaka till. Var det verkligen bättre förr, och i så fall när?",
      omslag: "bilder/bokomslag/tidstillflykt.jpg"
    },
    {
      titel: "Den sista sommaren",
      forfattare: "Gianfranco Calligarich",
      sasong: "Våren 2026",
      text: "En italiensk roman från 1973 som var bortglömd i årtionden innan den gavs ut på nytt. Leo har flyttat från Milano till Rom, där han driver runt mellan barer, fester och tillfälliga jobb tills han blir förälskad i den oberäkneliga Arianna. Är det här livet, en lång het sommar där ingenting egentligen händer? Och hur deppigt måste egentligen livet vara för ett riktigt romantiskt självmord?",
      omslag: "bilder/bokomslag/den-sista-sommaren.jpg"
    },

    // ---------- Sommaren 2026 ----------
    {
      titel: "Svålhålet",
      forfattare: "Mikael Niemi",
      sasong: "Sommaren 2026",
      text: "Niemi från Populärmusik från Vittula, fast nu ute i rymden. Berättelserna tar avstamp i Tornedalen och hamnar på okända planeter med märkliga varelser och stora frågor om universums början och slut. Lite Liftarens guide till galaxen, fast från Pajala. Säg hej då till kukprofessorn, ta på dig runkstrumpan och glid ner i frysen och vänta på de nerkylda sexdrömmarna!",
      omslag: "bilder/bokomslag/svalhalet.jpg"
    },

    // ---------- Hösten 2026 ----------
    {
      titel: "Kött",
      forfattare: "David Szalay",
      sasong: "Hösten 2026",
      text: "Bookerpriset 2025. Vi följer István från femtonåring i en ungersk småstad, där grannfrun förför honom, via ungdomsanstalt och kriget i Irak till London och ett liv bland de rika. Han svarar mest ”okej” och låter livet hända honom. Vad är en man som saknar ord för vad han känner?",
      omslag: "bilder/bokomslag/kott.jpg"
    },
    {
      titel: "Trofé",
      forfattare: "Gaea Schoeters",
      sasong: "Hösten 2026",
      text: "Hunter White är en stenrik amerikan som lever för storviltsjakt och bara saknar noshörningen för att ha skjutit alla de fem stora. När tjuvskyttar hinner före erbjuds han något helt annat att jaga. En belgisk roman vars inom \"manliga författare\" lyckats väldigt bra att skildra de inneboende motsättningarna i den moderna jaktkulturen. Vad skulle Leif GW Persson sagt?",
      omslag: "bilder/bokomslag/trofe.jpg"
    },
  ],
};
