/* ===================================================================
   cart.js — logika korpe i istorije porudžbina
   Korpa se čuva u localStorage (preživljava zatvaranje pretraživača,
   kako zahteva specifikacija: "na nivou sesije ili pretraživača").
   =================================================================== */

const KORPA_KLJUC = "kutijaIgara_korpa";
const ISTORIJA_KLJUC = "kutijaIgara_istorijaPorudzbina";

/** Vraća trenutni sadržaj korpe kao niz { id, kolicina }. */
function ucitajKorpu() {
  try {
    const sirovo = localStorage.getItem(KORPA_KLJUC);
    return sirovo ? JSON.parse(sirovo) : [];
  } catch (e) {
    console.error("Greška pri učitavanju korpe:", e);
    return [];
  }
}

/** Upisuje korpu u localStorage. */
function sacuvajKorpu(korpa) {
  localStorage.setItem(KORPA_KLJUC, JSON.stringify(korpa));
  azurirajBedzKorpe();
}

/** Dodaje igru u korpu (ili povećava količinu ako već postoji). */
function dodajUKorpu(id, kolicina = 1) {
  const korpa = ucitajKorpu();
  const postojeca = korpa.find((stavka) => stavka.id === id);
  if (postojeca) {
    postojeca.kolicina += kolicina;
  } else {
    korpa.push({ id, kolicina });
  }
  sacuvajKorpu(korpa);
}

/** Postavlja tačnu količinu za dati id (npr. iz input-a na strani korpe). */
function postaviKolicinu(id, kolicina) {
  let korpa = ucitajKorpu();
  kolicina = parseInt(kolicina, 10);
  if (isNaN(kolicina) || kolicina < 1) {
    korpa = korpa.filter((stavka) => stavka.id !== id);
  } else {
    const stavka = korpa.find((s) => s.id === id);
    if (stavka) stavka.kolicina = kolicina;
  }
  sacuvajKorpu(korpa);
}

/** Uklanja igru iz korpe potpuno. */
function ukloniIzKorpe(id) {
  const korpa = ucitajKorpu().filter((stavka) => stavka.id !== id);
  sacuvajKorpu(korpa);
}

/** Prazni celu korpu. */
function isprazniKorpu() {
  sacuvajKorpu([]);
}

/** Ukupan broj komada u korpi (za bedž u headeru). */
function ukupanBrojStavkiKorpe() {
  return ucitajKorpu().reduce((zbir, s) => zbir + s.kolicina, 0);
}

/** Vraća niz prošlih porudžbina. */
function ucitajIstorijuPorudzbina() {
  try {
    const sirovo = localStorage.getItem(ISTORIJA_KLJUC);
    return sirovo ? JSON.parse(sirovo) : [];
  } catch (e) {
    console.error("Greška pri učitavanju istorije porudžbina:", e);
    return [];
  }
}

/**
 * Finalizuje kupovinu: trenutnu korpu prebacuje u istoriju porudžbina
 * sa ukupnom cenom i datumom, zatim prazni korpu.
 * @param {Array} stavkeSaDetaljima - niz { id, kolicina, naziv, cena } za zapis u istoriju
 * @param {number} ukupno - ukupna cena porudžbine
 */
function finalizujKupovinu(stavkeSaDetaljima, ukupno) {
  const istorija = ucitajIstorijuPorudzbina();
  istorija.unshift({
    datum: new Date().toLocaleString("sr-RS"),
    stavke: stavkeSaDetaljima,
    ukupno: ukupno,
  });
  localStorage.setItem(ISTORIJA_KLJUC, JSON.stringify(istorija));
  isprazniKorpu();
}
