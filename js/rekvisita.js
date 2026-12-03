/* Föremålen på träbordet, ritade ovanifrån som SVG. Bara dekor, ingen data. */
(function (rot) {
  "use strict";

  var kaffekopp =
    '<svg viewBox="0 0 220 200" aria-hidden="true">' +
    '<defs>' +
    '<radialGradient id="fat" cx="45%" cy="40%"><stop offset="0" stop-color="#f3ece0"/><stop offset=".8" stop-color="#d8cdbb"/><stop offset="1" stop-color="#a89c88"/></radialGradient>' +
    '<radialGradient id="kaffe" cx="40%" cy="38%"><stop offset="0" stop-color="#5a3520"/><stop offset=".7" stop-color="#2c170c"/><stop offset="1" stop-color="#1a0d06"/></radialGradient>' +
    '</defs>' +
    '<ellipse cx="104" cy="108" rx="92" ry="88" fill="#000" opacity=".35"/>' +
    '<circle cx="100" cy="100" r="88" fill="url(#fat)"/>' +
    '<circle cx="100" cy="100" r="70" fill="none" stroke="#bfb29d" stroke-width="2"/>' +
    '<rect x="150" y="88" width="56" height="24" rx="12" fill="#e9e1d3" stroke="#b4a78f" stroke-width="2"/>' +
    '<circle cx="100" cy="100" r="58" fill="#efe7da" stroke="#c4b8a3" stroke-width="3"/>' +
    '<circle cx="100" cy="100" r="49" fill="url(#kaffe)"/>' +
    '<ellipse cx="86" cy="84" rx="16" ry="7" fill="#fff" opacity=".18" transform="rotate(-30 86 84)"/>' +
    '<path d="M60 150 q 30 18 70 4" stroke="#6b4a2e" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>' +
    '</svg>';

  function snusdosa(etikett, farg) {
    return (
      '<svg viewBox="0 0 140 140" aria-hidden="true">' +
      '<circle cx="74" cy="76" r="60" fill="#000" opacity=".35"/>' +
      '<circle cx="70" cy="70" r="60" fill="' + farg + '"/>' +
      '<circle cx="70" cy="70" r="53" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3"/>' +
      '<circle cx="70" cy="70" r="40" fill="none" stroke="#e9dcc0" stroke-width="2" stroke-dasharray="3 5"/>' +
      '<text x="70" y="66" text-anchor="middle" font-family="Bodoni Moda, serif" font-weight="800" font-size="20" fill="#f1e6cd">' + etikett + '</text>' +
      '<text x="70" y="86" text-anchor="middle" font-family="Spectral, serif" font-size="10" letter-spacing="1" fill="#f1e6cd" opacity=".8">STARK PORTION</text>' +
      '<ellipse cx="50" cy="40" rx="20" ry="8" fill="#fff" opacity=".12" transform="rotate(-35 50 40)"/>' +
      '</svg>'
    );
  }

  var askfat =
    '<svg viewBox="0 0 260 220" aria-hidden="true">' +
    '<defs><radialGradient id="glas" cx="40%" cy="35%"><stop offset="0" stop-color="#7d8a86" stop-opacity=".55"/><stop offset="1" stop-color="#2d3533" stop-opacity=".75"/></radialGradient>' +
    '<radialGradient id="glod"><stop offset="0" stop-color="#ffcf6b"/><stop offset=".5" stop-color="#e2541c"/><stop offset="1" stop-color="#5a1a08" stop-opacity="0"/></radialGradient></defs>' +
    '<circle cx="106" cy="116" r="86" fill="#000" opacity=".35"/>' +
    '<circle cx="100" cy="110" r="86" fill="url(#glas)" stroke="#a9b5b1" stroke-opacity=".5" stroke-width="3"/>' +
    '<circle cx="100" cy="110" r="58" fill="#3c3a36"/>' +
    '<circle cx="100" cy="110" r="58" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="6"/>' +
    '<path d="M70 120 q 20 -20 50 -4 q 14 10 -6 24 q -30 10 -44 -20z" fill="#8f8a82" opacity=".8"/>' +
    '<g transform="rotate(-8 100 110)"><rect x="84" y="128" width="40" height="8" rx="3" fill="#efe9dc"/><rect x="84" y="128" width="14" height="8" rx="2" fill="#c98a4b"/></g>' +
    '<g transform="rotate(30 100 110)"><rect x="70" y="88" width="34" height="8" rx="3" fill="#efe9dc"/><rect x="70" y="88" width="12" height="8" rx="2" fill="#c98a4b"/></g>' +
    '<g transform="rotate(-24 150 70)">' +
    '<rect x="108" y="58" width="150" height="24" rx="12" fill="#5b3418"/>' +
    '<rect x="108" y="58" width="150" height="24" rx="12" fill="none" stroke="#2c170b" stroke-width="2"/>' +
    '<path d="M120 62 l 130 0 M118 76 l 132 0" stroke="#7a4a26" stroke-width="1.5"/>' +
    '<rect x="200" y="56" width="22" height="28" fill="#8c1d1d"/><rect x="200" y="56" width="22" height="28" fill="none" stroke="#d8b25a" stroke-width="2"/>' +
    '<rect x="100" y="58" width="16" height="24" rx="8" fill="#9a958c"/>' +
    '<circle cx="104" cy="70" r="11" fill="url(#glod)" class="glod"/>' +
    '</g>' +
    '</svg>';

  var whiskyglas =
    '<svg viewBox="0 0 200 200" aria-hidden="true">' +
    '<defs>' +
    '<radialGradient id="whisky" cx="42%" cy="40%"><stop offset="0" stop-color="#e7a64a"/><stop offset=".65" stop-color="#a85d17"/><stop offset="1" stop-color="#5e2f0a"/></radialGradient>' +
    '</defs>' +
    '<circle cx="108" cy="108" r="84" fill="#000" opacity=".3"/>' +
    '<circle cx="100" cy="100" r="84" fill="#d7e2e0" fill-opacity=".18" stroke="#e9f2f0" stroke-opacity=".6" stroke-width="5"/>' +
    '<circle cx="100" cy="100" r="70" fill="url(#whisky)" opacity=".92"/>' +
    '<g opacity=".85">' +
    '<rect x="66" y="70" width="40" height="38" rx="7" fill="#f3e3c2" fill-opacity=".55" stroke="#fff" stroke-opacity=".7" stroke-width="2" transform="rotate(14 86 89)"/>' +
    '<rect x="98" y="96" width="36" height="34" rx="7" fill="#f3e3c2" fill-opacity=".5" stroke="#fff" stroke-opacity=".7" stroke-width="2" transform="rotate(-20 116 113)"/>' +
    '</g>' +
    '<path d="M48 62 a 70 70 0 0 1 60 -30" stroke="#fff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>' +
    '</svg>';

  var tandsticksask =
    '<svg viewBox="0 0 140 100" aria-hidden="true">' +
    '<rect x="14" y="16" width="118" height="78" rx="4" fill="#000" opacity=".3"/>' +
    '<rect x="8" y="10" width="118" height="78" rx="4" fill="#c4361f"/>' +
    '<rect x="8" y="10" width="118" height="78" rx="4" fill="none" stroke="#5c140a" stroke-width="2"/>' +
    '<rect x="20" y="22" width="94" height="54" fill="none" stroke="#f2d98f" stroke-width="2"/>' +
    '<text x="67" y="56" text-anchor="middle" font-family="Bodoni Moda, serif" font-weight="900" font-size="18" fill="#f2d98f">TÄNDSTICKOR</text>' +
    '</svg>';

  rot.Rekvisita = [
    { namn: "kaffekopp", svg: kaffekopp },
    { namn: "snus snus--1", svg: snusdosa("GENERALEN", "#22344f") },
    { namn: "askfat", svg: askfat },
    { namn: "whisky", svg: whiskyglas },
    { namn: "snus snus--2", svg: snusdosa("LÖSSNUS", "#3f5b2a") },
    { namn: "tandstickor", svg: tandsticksask },
    { namn: "kaffekopp kaffekopp--2", svg: kaffekopp.replace(/id="(fat|kaffe)"/g, 'id="$1b"').replace(/url\(#(fat|kaffe)\)/g, "url(#$1b)") },
  ];
})(this);
