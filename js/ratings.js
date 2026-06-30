/* ===================================================================
   ratings.js — ocene (1-5) i komentari po igri, čuvani u localStorage
   =================================================================== */

const OCENE_KLJUC = "kutijaIgara_oceneIKomentari";

/** Učitava ceo objekat { [gameId]: { ocene: [int], komentari: [{autor, tekst, datum}] } } */
function ucitajPodatkeOIgrama() {
  try {
    const sirovo = localStorage.getItem(OCENE_KLJUC);
    return sirovo ? JSON.parse(sirovo) : {};
  } catch (e) {
    console.error("Greška pri učitavanju ocena:", e);
    return {};
  }
}

function sacuvajPodatkeOIgrama(podaci) {
  localStorage.setItem(OCENE_KLJUC, JSON.stringify(podaci));
}

/** Vraća podatke za jednu igru, inicijalizuje ako ne postoje. */
function podaciZaIgru(gameId) {
  const svi = ucitajPodatkeOIgrama();
  if (!svi[gameId]) {
    svi[gameId] = { ocene: [], komentari: [] };
  }
  return svi[gameId];
}

/** Dodaje novu ocenu (1-5) za igru. */
function dodajOcenu(gameId, ocena) {
  const svi = ucitajPodatkeOIgrama();
  if (!svi[gameId]) svi[gameId] = { ocene: [], komentari: [] };
  svi[gameId].ocene.push(parseInt(ocena, 10));
  sacuvajPodatkeOIgrama(svi);
}

/** Vraća prosečnu ocenu igre (0 ako nema ocena). */
function prosecnaOcena(gameId) {
  const podaci = podaciZaIgru(gameId);
  if (podaci.ocene.length === 0) return 0;
  const zbir = podaci.ocene.reduce((a, b) => a + b, 0);
  return zbir / podaci.ocene.length;
}

/** Broj ocena za igru. */
function brojOcena(gameId) {
  return podaciZaIgru(gameId).ocene.length;
}

/** Dodaje komentar za igru. */
function dodajKomentar(gameId, autor, tekst) {
  const svi = ucitajPodatkeOIgrama();
  if (!svi[gameId]) svi[gameId] = { ocene: [], komentari: [] };
  svi[gameId].komentari.unshift({
    autor: autor || "Anonimni gost",
    tekst: tekst,
    datum: new Date().toLocaleDateString("sr-RS"),
  });
  sacuvajPodatkeOIgrama(svi);
}

/** Vraća sve komentare za igru (najnoviji prvi). */
function ucitajKomentare(gameId) {
  return podaciZaIgru(gameId).komentari;
}

/**
 * Generiše HTML string sa zvezdicama za prikaz prosečne ocene.
 * @param {number} prosek - decimalna vrednost 0-5
 */
function htmlZvezdice(prosek) {
  let html = '<span class="zvezdice" aria-hidden="true">';
  for (let i = 1; i <= 5; i++) {
    html += i <= Math.round(prosek) ? "★" : '<span class="prazna">★</span>';
  }
  html += "</span>";
  return html;
}
