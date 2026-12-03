/* Ritar ut sidorna utifrån KLUBBEN (innehall.js) och BETYG (betyg.js).
   All text från datafilerna sätts med textContent – aldrig som HTML. */
(function () {
  "use strict";

  var K = window.KLUBBEN || {};
  var BETYG = window.BETYG || [];
  var L = window.Logik;
  var sida = document.body.getAttribute("data-sida");

  /* ---------- hjälpare ---------- */

  function el(tagg, attr) {
    var nod = document.createElement(tagg);
    var barn = Array.prototype.slice.call(arguments, 2);
    Object.keys(attr || {}).forEach(function (k) {
      var v = attr[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "text") nod.textContent = v;
      else if (k === "class") nod.className = v;
      else if (k.indexOf("on") === 0) nod.addEventListener(k.slice(2), v);
      else nod.setAttribute(k, v === true ? "" : v);
    });
    barn.forEach(function (b) {
      if (b === null || b === undefined || b === false) return;
      nod.appendChild(typeof b === "string" ? document.createTextNode(b) : b);
    });
    return nod;
  }

  function q(sel) {
    return document.querySelector(sel);
  }

  // Liten deterministisk slump, så att bordet ser likadant ut varje gång.
  function slump(fro) {
    var x = Math.sin(fro * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  }

  function hittaBok(titel) {
    var nyckel = String(titel || "").trim().toLowerCase();
    return (K.bocker || []).filter(function (b) {
      return b.titel.trim().toLowerCase() === nyckel;
    })[0];
  }

  var MANADER = ["januari", "februari", "mars", "april", "maj", "juni", "juli",
    "augusti", "september", "oktober", "november", "december"];
  var VECKODAGAR = ["söndag", "måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag"];

  function snyggtDatum(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return { veckodag: VECKODAGAR[d.getDay()], dag: d.getDate(), manad: MANADER[d.getMonth()] };
  }

  /* ---------- omslag ---------- */

  function laderomslag(bok) {
    return el("div", { class: "laderomslag", role: "img", "aria-label": "Omslag: " + bok.titel },
      el("span", { class: "laderomslag__titel", text: bok.titel }),
      el("span", { class: "laderomslag__forf", text: bok.forfattare }));
  }

  function omslag(bok, klass) {
    var hallare = el("div", { class: "omslag " + (klass || "") });
    if (!bok.omslag) {
      hallare.appendChild(laderomslag(bok));
      return hallare;
    }
    var bild = el("img", {
      src: bok.omslag, alt: "Omslag: " + bok.titel + " av " + bok.forfattare, loading: "lazy",
      onerror: function () { hallare.replaceChildren(laderomslag(bok)); },
    });
    hallare.appendChild(bild);
    return hallare;
  }

  /* ---------- betyg ---------- */

  function stjarnor(snitt, antal) {
    var bredd = snitt ? (snitt / 5) * 100 : 0;
    var text = snitt
      ? String(snitt).replace(".", ",") + " av 5 (" + antal + (antal === 1 ? " betyg)" : " betyg)")
      : "Inga betyg än";
    return el("div", { class: "stjarnor" + (snitt ? "" : " stjarnor--tom") },
      el("span", { class: "stjarnor__rad", "aria-hidden": "true" },
        el("span", { class: "stjarnor__fyllda", style: "width:" + bredd + "%" })),
      el("span", { class: "stjarnor__text", text: text }));
  }

  function betygsknapp(text) {
    var lank = K.formular && K.formular.url;
    if (!lank) return null;
    return el("a", { class: "knapp", href: lank, target: "_blank", rel: "noopener", text: text });
  }

  /* ---------- ljusbordet ---------- */

  var ljusbord = q(".ljusbord");
  function oppnaLjusbord(post) {
    if (!ljusbord) return;
    var yta = ljusbord.querySelector(".ljusbord__innehall");
    yta.replaceChildren();
    var media = post.video
      ? el("video", { src: post.video, poster: post.bild, controls: true, autoplay: true, playsinline: true })
      : el("img", { src: post.bild, alt: post.text || "" });
    yta.appendChild(el("figure", {}, media, post.text ? el("figcaption", { text: post.text }) : null));
    ljusbord.showModal();
  }
  if (ljusbord) {
    ljusbord.querySelector(".ljusbord__stang").addEventListener("click", function () { ljusbord.close(); });
    ljusbord.addEventListener("click", function (e) { if (e.target === ljusbord) ljusbord.close(); });
    ljusbord.addEventListener("close", function () {
      ljusbord.querySelector(".ljusbord__innehall").replaceChildren();
    });
  }

  function polaroid(post, extraKlass, stil) {
    var media;
    if (post.video && post.loop) {
      media = el("video", { src: post.video, poster: post.bild, muted: true, loop: true, playsinline: true, autoplay: true, "aria-hidden": "true" });
      media.muted = true;
    } else {
      media = el("img", { src: post.bild, alt: "", loading: "lazy" });
    }
    return el("button", {
      type: "button",
      class: "polaroid " + (post.video && !post.loop ? "polaroid--video " : "") + (extraKlass || ""),
      style: stil || null,
      "aria-label": "Visa större: " + (post.text || "bild"),
      onclick: function () { oppnaLjusbord(post); },
    },
      el("span", { class: "polaroid__bild" }, media),
      el("span", { class: "polaroid__text", text: post.text || "" }));
  }

  /* ---------- meny ---------- */

  Array.prototype.forEach.call(document.querySelectorAll(".meny a"), function (a) {
    if (a.getAttribute("data-sida") === sida) a.setAttribute("aria-current", "page");
  });

  /* ---------- startsidan ---------- */

  function ritaNastaTraff() {
    var yta = q(".traff__innehall");
    if (!yta) return;
    var t = K.nastaTraff || {};
    var bok = hittaBok(t.bok);
    var datum = snyggtDatum(t.datum);
    var ned = L.nedrakning(t.datum, new Date());
    var info = el("div", { class: "traff__info" },
      datum && ned.dagar !== null
        ? el("p", { class: "traff__datum" },
            el("span", { class: "traff__veckodag", text: datum.veckodag }),
            el("span", { class: "traff__dag", text: String(datum.dag) }),
            el("span", { class: "traff__manad", text: datum.manad + (t.tid ? " kl. " + t.tid : "") }))
        : el("p", { class: "traff__datum traff__datum--spikas", text: "Datum spikas snart" }),
      el("p", { class: "traff__bok" },
        el("span", { class: "traff__titel", text: t.bok || "Boken meddelas" }),
        bok ? el("span", { class: "traff__forf", text: bok.forfattare }) : null),
      t.plats ? el("p", { class: "traff__plats", text: t.plats }) : null,
      ned.dagar !== null ? el("p", { class: "traff__nedrakning", text: ned.text }) : null);
    yta.replaceChildren();
    if (bok) yta.appendChild(omslag(bok, "traff__omslag"));
    yta.appendChild(info);
  }

  function ritaSasong() {
    var rubrik = q("#sasong-rubrik");
    var hylla = q(".hylla");
    if (!hylla) return;
    var sasong = K.aktuellSasong || "";
    rubrik.textContent = sasong ? "Säsongens böcker, " + sasong.toLowerCase() : "Säsongens böcker";
    var bocker = (K.bocker || []).filter(function (b) { return b.sasong === sasong; });
    if (!bocker.length) {
      hylla.appendChild(el("p", { class: "hylla__tom", text: "Hyllan är tom. Säsongens böcker spikas på nästa träff." }));
      return;
    }
    bocker.forEach(function (bok, i) {
      hylla.appendChild(el("figure", { class: "hylla__bok", style: "--luta:" + ((slump(i + 3) - 0.5) * 4).toFixed(1) + "deg" },
        omslag(bok),
        el("figcaption", {},
          el("span", { class: "hylla__titel", text: bok.titel }),
          el("span", { class: "hylla__forf", text: bok.forfattare }))));
    });
  }

  function ritaBordet() {
    var bord = q(".bordet");
    if (!bord) return;
    var poster = K.bordet || [];
    // Allt är utplacerat för hand (procent av bordet) så att föremålen syns mellan bilderna.
    var platser = [[2, 2], [30, 4], [41, 37], [84, 74], [63, 87], [21, 89], [87, 4]];
    (window.Rekvisita || []).forEach(function (r, i) {
      var p = platser[i % platser.length];
      var nod = el("div", { class: "rekvisita rekvisita--" + r.namn.split(" ").join(" rekvisita--"), style: "left:" + p[0] + "%;top:" + p[1] + "%;--vrid:" + Math.round(slump(i) * 360) + "deg" });
      nod.innerHTML = r.svg; // konstant SVG från rekvisita.js, inte data
      bord.appendChild(nod);
    });
    // Ringar efter kaffekoppar och glas.
    [[16, 40], [58, 26], [50, 72], [92, 40], [36, 22]].forEach(function (p, i) {
      bord.appendChild(el("span", { class: "ring", "aria-hidden": "true", style: "left:" + p[0] + "%;top:" + p[1] + "%;--storlek:" + (70 + slump(i + 20) * 50) + "px" }));
    });
    var fack = [[16, 2], [44, 3], [60, 5], [73, 13], [3, 23], [20, 27], [61, 30], [80, 33],
      [6, 51], [24, 55], [60, 57], [41, 62], [2, 76], [73, 52]];
    poster.forEach(function (post, i) {
      var f = fack[i] || [5 + slump(i + 1) * 80, 5 + slump(i + 7) * 75];
      var vrid = ((slump(i + 11) - 0.5) * 24).toFixed(1);
      bord.appendChild(polaroid(post, "polaroid--bord",
        "left:" + f[0].toFixed(1) + "%;top:" + f[1].toFixed(1) + "%;--vrid:" + vrid + "deg;z-index:" + (10 + i)));
    });
  }

  function ritaMedia() {
    var m = K.media || {};
    var skiva = q(".hymn__skiva");
    var ljud = q(".hymn__ljud");
    var status = q(".hymn__status");
    if (skiva && ljud && m.lat) {
      ljud.src = m.lat;
      skiva.addEventListener("click", function () {
        if (ljud.paused) ljud.play(); else ljud.pause();
      });
      ljud.addEventListener("play", function () {
        skiva.classList.add("spelar");
        skiva.setAttribute("aria-label", "Pausa klubbens hymn");
        status.textContent = "Spelar. Tryck igen för att pausa.";
      });
      ljud.addEventListener("pause", function () {
        skiva.classList.remove("spelar");
        skiva.setAttribute("aria-label", "Spela klubbens hymn");
        status.textContent = "Pausad.";
      });
    } else if (skiva) {
      skiva.closest(".hymn").hidden = true;
    }
    var hymn = q(".hymn");
    if (hymn && m.musikvideo && m.musikvideo.video) {
      hymn.appendChild(polaroid(m.musikvideo, "polaroid--hymn", "--vrid:-4deg"));
    }
    var fasad = q(".trailer__fasad");
    if (fasad && m.trailerYoutubeId) {
      fasad.addEventListener("click", function () {
        var ram = el("iframe", {
          src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(m.trailerYoutubeId) + "?autoplay=1",
          title: "Trailer: Den manliga bokcirkeln",
          allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
          allowfullscreen: true,
        });
        fasad.replaceWith(el("div", { class: "trailer__ram" }, ram));
      });
    } else if (fasad) {
      fasad.closest(".trailer").hidden = true;
    }
  }

  /* ---------- lästa böcker ---------- */

  function ritaLasta() {
    var yta = q(".sasonger");
    if (!yta) return;
    var val = q(".sasongsval");
    var topp = q(".sidrubrik__betyg");
    var allmanLank = betygsknapp("Sätt betyg i formuläret");
    if (topp && allmanLank) {
      topp.appendChild(el("p", { text: "Har du läst någon av böckerna? Ge den stjärnor och skriv vad du tyckte. Betygen dyker upp här under böckerna." }));
      topp.appendChild(allmanLank);
    } else if (topp) {
      topp.remove();
    }

    L.grupperaPerSasong(K.bocker).forEach(function (grupp) {
      var id = L.slug(grupp.sasong);
      val.appendChild(el("a", { href: "#" + id, text: grupp.sasong }));
      var sektion = el("section", { class: "sasong", id: id, "aria-labelledby": id + "-rubrik" },
        el("h2", { class: "sasong__rubrik", id: id + "-rubrik", text: grupp.sasong }));
      grupp.bocker.forEach(function (bok, i) {
        var b = L.betygFor(bok.titel, BETYG);
        var kommentarer = b.kommentarer.length
          ? el("ul", { class: "kommentarer" }, ...b.kommentarer.map(function (k) {
              return el("li", {},
                el("q", { text: k.kommentar }),
                el("span", { class: "kommentarer__namn", text: (k.namn ? k.namn : "Anonym") + (k.stjarnor ? ", " + k.stjarnor + " av 5" : "") }));
            }))
          : null;
        sektion.appendChild(el("article", { class: "bok", id: L.slug(bok.titel) },
          omslag(bok, "bok__omslag"),
          el("div", { class: "bok__text" },
            el("h3", { class: "bok__titel", text: bok.titel }),
            el("p", { class: "bok__forf", text: bok.forfattare }),
            el("p", { class: "bok__omdome", text: bok.text }),
            el("div", { class: "bok__betyg" }, stjarnor(b.snitt, b.antal)),
            kommentarer),
          bok.traffbild
            ? polaroid({ bild: bok.traffbild, text: "Träffen, " + grupp.sasong.toLowerCase() }, "polaroid--bok",
                "--vrid:" + ((slump(i + bok.titel.length) - 0.5) * 10).toFixed(1) + "deg")
            : null));
      });
      yta.appendChild(sektion);
    });
  }

  /* ---------- medlemmar ---------- */

  function ritaMedlemmar() {
    var yta = q(".medlemslista");
    if (!yta) return;
    (K.medlemmar || []).forEach(function (m, i) {
      yta.appendChild(el("article", { class: "medlem" },
        m.bild
          ? el("div", { class: "medlem__foto", style: "--vrid:" + ((slump(i + 2) - 0.5) * 6).toFixed(1) + "deg" },
              el("img", { src: m.bild, alt: "Porträtt av " + m.namn, loading: "lazy" }))
          : null,
        el("div", { class: "medlem__text" },
          el("h2", { text: m.namn }),
          m.roll ? el("p", { class: "medlem__roll", text: m.roll }) : null,
          el("p", { text: m.text || "" }))));
    });
  }

  if (sida === "start") {
    ritaNastaTraff();
    ritaSasong();
    ritaBordet();
    ritaMedia();
  } else if (sida === "lasta") {
    ritaLasta();
  } else if (sida === "medlemmar") {
    ritaMedlemmar();
  }
})();
