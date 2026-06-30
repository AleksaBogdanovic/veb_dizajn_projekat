/* ===================================================================
   games-data.js — učitavanje podataka o igrama iz data/games.json
   i pomoćne funkcije za pretragu/filtriranje.
   Putanja do games.json se prilagođava u zavisnosti od dubine stranice
   (vidi data-json-path atribut na <body> ili podrazumevanu putanju).
   =================================================================== */

/**
 * Vraća podatke o igrama.
 *
 * Podaci su ugrađeni direktno u js/games-embedded.js (kao konstanta
 * PODACI_O_IGRAMA) umesto da se učitavaju preko fetch("data/games.json").
 * Razlog: fetch() ka lokalnom fajlu ne radi u većini pretraživača kada se
 * stranica otvori direktno (dupli klik, file:// protokol) — radi samo
 * kada se sajt servira preko HTTP servera. Ugrađivanjem podataka u JS
 * fajl, stranica radi identično i bez servera i sa serverom.
 *
 * Parametar putanja se ne koristi, ali je ostavljen da pozivi u ostatku
 * koda (catalog.js, game-detail.js, account.js, sve *.html stranice)
 * ne moraju da se menjaju.
 *
 * @param {string} putanja - zadržano za kompatibilnost, nije korišćeno
 * @returns {Promise<Object>} objekat sa grupama igara
 */
async function ucitajIgre(putanja) {
  if (typeof PODACI_O_IGRAMA === "undefined") {
    throw new Error("js/games-embedded.js nije učitan pre games-data.js");
  }
  return PODACI_O_IGRAMA;
}

/** Vraća plitak niz svih igara iz svih grupa, sa dodatim poljem groupName po jeziku. */
function sveIgrePlitko(podaci) {
  const sve = [];
  for (const kljucGrupe in podaci) {
    const grupa = podaci[kljucGrupe];
    grupa.games.forEach((g) => {
      sve.push(Object.assign({}, g, { groupKey: kljucGrupe, groupNameSr: grupa.sr, groupNameEn: grupa.en }));
    });
  }
  return sve;
}

/** Pronalazi jednu igru po id-u kroz sve grupe. */
function nadjiIgruPoId(podaci, id) {
  return sveIgrePlitko(podaci).find((g) => g.id === id) || null;
}

/** Formatira cenu u RSD sa razdvajanjem hiljada (npr. 3.490 РСД). */
function formatirajCenu(cena, jezik) {
  const formatirano = cena.toLocaleString(jezik === "en" ? "en-US" : "sr-RS");
  return jezik === "en" ? `${formatirano} RSD` : `${formatirano} РСД`;
}
