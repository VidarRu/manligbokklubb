const test = require("node:test");
const assert = require("node:assert/strict");
const L = require("../js/logik.js");

test("slug gör enkla filnamn", () => {
  assert.equal(L.slug("Sällskapet för ofrivilliga drömmare"), "sallskapet-for-ofrivilliga-drommare");
  assert.equal(L.slug("Boys' Bookclub"), "boys-bookclub");
  assert.equal(L.slug("Trofé"), "trofe");
  assert.equal(L.slug("17 juni"), "17-juni");
});

test("nedrakning", () => {
  const idag = new Date(2026, 11, 3, 15, 0);
  assert.deepEqual(L.nedrakning("2026-12-03", idag), { dagar: 0, text: "I kväll!" });
  assert.deepEqual(L.nedrakning("2026-12-04", idag), { dagar: 1, text: "I morgon" });
  assert.deepEqual(L.nedrakning("2026-12-08", idag), { dagar: 5, text: "Om 5 dagar" });
  assert.deepEqual(L.nedrakning("2026-12-01", idag), { dagar: null, text: "Datum spikas snart" });
  assert.deepEqual(L.nedrakning("", idag), { dagar: null, text: "Datum spikas snart" });
  assert.deepEqual(L.nedrakning(undefined, idag), { dagar: null, text: "Datum spikas snart" });
  assert.deepEqual(L.nedrakning("snart", idag), { dagar: null, text: "Datum spikas snart" });
});

test("betygFor räknar snitt och samlar kommentarer", () => {
  const betyg = [
    { bok: "Kött", stjarnor: 3, kommentar: "Okej.", namn: "A", datum: "2026-11-01" },
    { bok: "Kött", stjarnor: 4, kommentar: "", namn: "B", datum: "2026-11-02" },
    { bok: "Trofé", stjarnor: 5, kommentar: "Pang", namn: "C", datum: "2026-11-03" },
  ];
  const r = L.betygFor("Kött", betyg);
  assert.equal(r.snitt, 3.5);
  assert.equal(r.antal, 2);
  assert.deepEqual(r.kommentarer.map((k) => k.namn), ["A"]);
  assert.deepEqual(L.betygFor("Okänd", betyg), { snitt: null, antal: 0, kommentarer: [] });
  assert.deepEqual(L.betygFor("Kött", undefined), { snitt: null, antal: 0, kommentarer: [] });
});

test("betygFor matchar titel oavsett skiftläge och mellanslag", () => {
  const r = L.betygFor("Starship troopers", [{ bok: " starship Troopers ", stjarnor: 4 }]);
  assert.equal(r.antal, 1);
});

test("grupperaPerSasong sorterar nyast först", () => {
  const bocker = ["Hösten 2025", "Våren 2026", "Sommaren 2026", "Hösten 2026", "Våren 2026"].map(
    (sasong, i) => ({ titel: "b" + i, sasong })
  );
  const g = L.grupperaPerSasong(bocker);
  assert.deepEqual(g.map((x) => x.sasong), ["Hösten 2026", "Sommaren 2026", "Våren 2026", "Hösten 2025"]);
  assert.deepEqual(g[2].bocker.map((b) => b.titel), ["b1", "b4"]);
});

test("formularLank", () => {
  assert.equal(L.formularLank({ url: "" }, "Kött"), null);
  assert.equal(L.formularLank(undefined, "Kött"), null);
  assert.equal(L.formularLank({ url: "https://forms.gle/x" }, "Kött"), "https://forms.gle/x");
  assert.equal(
    L.formularLank({ url: "https://docs.google.com/forms/d/e/ABC/viewform", bokFalt: "entry.123" }, "Ett paraply för denna dag"),
    "https://docs.google.com/forms/d/e/ABC/viewform?usp=pp_url&entry.123=Ett%20paraply%20f%C3%B6r%20denna%20dag"
  );
});
