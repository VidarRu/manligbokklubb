const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const rot = path.join(__dirname, "..");
function lasGlobal(fil, namn) {
  const ctx = {};
  vm.runInNewContext(fs.readFileSync(path.join(rot, fil), "utf8") + `;this.${namn}=${namn};`, ctx);
  return ctx[namn];
}
const KLUBBEN = lasGlobal("js/innehall.js", "KLUBBEN");
const BETYG = lasGlobal("js/betyg.js", "BETYG");

test("alla 30 böcker har grunddata", () => {
  assert.equal(KLUBBEN.bocker.length, 30);
  for (const b of KLUBBEN.bocker) {
    for (const f of ["titel", "forfattare", "sasong", "text"]) assert.ok(b[f], `${b.titel}: saknar ${f}`);
    assert.match(b.sasong, /^(Våren|Sommaren|Hösten) \d{4}$/, b.titel);
  }
});

test("alla refererade filer finns", () => {
  const filer = [];
  for (const b of KLUBBEN.bocker) filer.push(b.omslag, b.traffbild);
  for (const m of KLUBBEN.medlemmar) filer.push(m.bild);
  for (const p of KLUBBEN.bordet) filer.push(p.bild, p.video);
  filer.push(KLUBBEN.media.lat, KLUBBEN.media.musikvideo.video, KLUBBEN.media.musikvideo.bild);
  for (const f of filer.filter(Boolean)) assert.ok(fs.existsSync(path.join(rot, f)), `saknas: ${f}`);
});

test("nio träffbilder är kopplade", () => {
  assert.equal(KLUBBEN.bocker.filter((b) => b.traffbild).length, 9);
});

test("aktuell säsong och nästa träff är rimliga", () => {
  assert.ok(KLUBBEN.bocker.some((b) => b.sasong === KLUBBEN.aktuellSasong));
  assert.match(KLUBBEN.nastaTraff.datum, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(KLUBBEN.nastaTraff.tid, /^\d{2}:\d{2}$/);
});

test("betygsformuläret är en riktig länk", () => {
  assert.match(KLUBBEN.formular.url, /^https:\/\/(forms\.gle|docs\.google\.com\/forms)\//);
});

test("betyg är en lista", () => {
  assert.ok(Array.isArray(BETYG));
});
