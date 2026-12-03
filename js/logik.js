/* Ren logik utan DOM. Används av sidorna (window.Logik) och av testerna (require). */
(function (rot) {
  "use strict";

  function slug(text) {
    return String(text)
      .toLowerCase()
      .replace(/[åä]/g, "a")
      .replace(/ö/g, "o")
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/'/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  var SPIKAS = { dagar: null, text: "Datum spikas snart" };

  function nedrakning(datumIso, idag) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(datumIso || "");
    if (!m) return SPIKAS;
    var traff = new Date(+m[1], +m[2] - 1, +m[3]);
    var nu = new Date(idag.getFullYear(), idag.getMonth(), idag.getDate());
    var dagar = Math.round((traff - nu) / 86400000);
    if (dagar < 0) return SPIKAS;
    if (dagar === 0) return { dagar: 0, text: "I kväll!" };
    if (dagar === 1) return { dagar: 1, text: "I morgon" };
    return { dagar: dagar, text: "Om " + dagar + " dagar" };
  }

  function nyckel(titel) {
    return String(titel || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function betygFor(titel, betyg) {
    var mina = (betyg || []).filter(function (b) {
      return nyckel(b.bok) === nyckel(titel);
    });
    var stjarnor = mina
      .map(function (b) { return Number(b.stjarnor); })
      .filter(function (s) { return s >= 1 && s <= 5; });
    var snitt = stjarnor.length
      ? Math.round((stjarnor.reduce(function (a, b) { return a + b; }, 0) / stjarnor.length) * 10) / 10
      : null;
    return {
      snitt: snitt,
      antal: stjarnor.length,
      kommentarer: mina.filter(function (b) { return String(b.kommentar || "").trim(); }),
    };
  }

  var ORDNING = { "Våren": 0, "Sommaren": 1, "Hösten": 2 };

  function sasongVarde(sasong) {
    var delar = String(sasong).split(" ");
    return Number(delar[1]) * 10 + (ORDNING[delar[0]] || 0);
  }

  function grupperaPerSasong(bocker) {
    var grupper = [];
    var index = {};
    (bocker || []).forEach(function (b) {
      if (!(b.sasong in index)) {
        index[b.sasong] = grupper.length;
        grupper.push({ sasong: b.sasong, bocker: [] });
      }
      grupper[index[b.sasong]].bocker.push(b);
    });
    return grupper.sort(function (a, b) { return sasongVarde(b.sasong) - sasongVarde(a.sasong); });
  }

  function formularLank(formular, titel) {
    if (!formular || !formular.url) return null;
    if (!formular.bokFalt) return formular.url;
    var sep = formular.url.indexOf("?") === -1 ? "?" : "&";
    return formular.url + sep + "usp=pp_url&" + formular.bokFalt + "=" + encodeURIComponent(titel);
  }

  var Logik = {
    slug: slug,
    nedrakning: nedrakning,
    betygFor: betygFor,
    grupperaPerSasong: grupperaPerSasong,
    formularLank: formularLank,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = Logik;
  else rot.Logik = Logik;
})(this);
