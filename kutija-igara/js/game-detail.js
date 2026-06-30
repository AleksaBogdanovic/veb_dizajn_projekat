/* ===================================================================
   game-detail.js — logika za stranicu pojedinačne igre:
   prikaz podataka, ocenjivanje, komentari, dodavanje u korpu
   =================================================================== */

/**
 * Inicijalizuje stranicu detalja igre.
 * @param {Object} opcije
 * @param {string} opcije.gameId - id igre (npr. "katan")
 * @param {string} opcije.jezik - "sr" ili "en"
 * @param {string} opcije.jsonPutanja - putanja do data/games.json
 */
async function inicijalizujDetaljIgre(opcije) {
  const { gameId, jezik, jsonPutanja } = opcije;

  const tekst = {
    sr: {
      bezOcena: "Još nema ocena. Budite prvi koji će oceniti ovu igru!",
      ocena: "ocena",
      ocene: "ocene",
      hvalaZaOcenu: "Hvala na oceni!",
      hvalaZaKomentar: "Komentar je dodat.",
      dodatoUKorpu: "Dodato u korpu!",
      molimoOcenu: "Izaberite ocenu od 1 do 5 zvezdica.",
      molimoKomentar: "Unesite tekst komentara.",
      bezKomentara: "Još nema komentara za ovu igru.",
    },
    en: {
      bezOcena: "No ratings yet. Be the first to rate this game!",
      ocena: "rating",
      ocene: "ratings",
      hvalaZaOcenu: "Thanks for rating!",
      hvalaZaKomentar: "Comment added.",
      dodatoUKorpu: "Added to cart!",
      molimoOcenu: "Please select a rating from 1 to 5 stars.",
      molimoKomentar: "Please enter a comment.",
      bezKomentara: "No comments yet for this game.",
    },
  }[jezik];

  let igra;
  try {
    const podaci = await ucitajIgre(jsonPutanja);
    igra = nadjiIgruPoId(podaci, gameId);
  } catch (e) {
    console.error(e);
    return;
  }
  if (!igra) return;

  function osveziPrikazOcena() {
    const prosek = prosecnaOcena(gameId);
    const broj = brojOcena(gameId);
    const kontejnerProsek = document.getElementById("prosecna-ocena-prikaz");
    if (kontejnerProsek) {
      if (broj === 0) {
        kontejnerProsek.innerHTML = `<span class="text-muted">${tekst.bezOcena}</span>`;
      } else {
        kontejnerProsek.innerHTML = `${htmlZvezdice(prosek)} <strong>${prosek.toFixed(1)}</strong> <span class="text-muted">(${broj} ${broj === 1 ? tekst.ocena : tekst.ocene})</span>`;
      }
    }
  }

  function osveziPrikazKomentara() {
    const lista = document.getElementById("lista-komentara");
    if (!lista) return;
    const komentari = ucitajKomentare(gameId);
    if (komentari.length === 0) {
      lista.innerHTML = `<p class="text-muted">${tekst.bezKomentara}</p>`;
      return;
    }
    lista.innerHTML = komentari.map((k) => `
      <div class="komentar-item">
        <div class="d-flex justify-content-between">
          <span class="komentar-autor">${escapeHtml(k.autor)}</span>
          <span class="komentar-datum">${k.datum}</span>
        </div>
        <p class="mb-0 mt-1">${escapeHtml(k.tekst)}</p>
      </div>
    `).join("");
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  osveziPrikazOcena();
  osveziPrikazKomentara();

  // ----- Ocenjivanje zvezdicama -----
  let izabranaOcena = 0;
  const zvezdiceInput = document.querySelectorAll("#star-input-ocena .star");
  zvezdiceInput.forEach((zvezda) => {
    zvezda.addEventListener("click", () => {
      izabranaOcena = parseInt(zvezda.dataset.vrednost, 10);
      zvezdiceInput.forEach((z) => {
        z.classList.toggle("active", parseInt(z.dataset.vrednost, 10) <= izabranaOcena);
      });
    });
  });

  const formaOcena = document.getElementById("forma-ocena");
  if (formaOcena) {
    formaOcena.addEventListener("submit", (e) => {
      e.preventDefault();
      if (izabranaOcena < 1) {
        prikaziObavestenje(tekst.molimoOcenu);
        return;
      }
      dodajOcenu(gameId, izabranaOcena);
      osveziPrikazOcena();
      prikaziObavestenje(tekst.hvalaZaOcenu);
      izabranaOcena = 0;
      zvezdiceInput.forEach((z) => z.classList.remove("active"));
    });
  }

  // ----- Komentari -----
  const formaKomentar = document.getElementById("forma-komentar");
  if (formaKomentar) {
    formaKomentar.addEventListener("submit", (e) => {
      e.preventDefault();
      const autorInput = document.getElementById("komentar-autor");
      const tekstInput = document.getElementById("komentar-tekst");
      if (!tekstInput.value.trim()) {
        prikaziObavestenje(tekst.molimoKomentar);
        return;
      }
      dodajKomentar(gameId, autorInput.value.trim(), tekstInput.value.trim());
      osveziPrikazKomentara();
      prikaziObavestenje(tekst.hvalaZaKomentar);
      formaKomentar.reset();
    });
  }

  // ----- Dodavanje u korpu -----
  const dugmeKorpa = document.getElementById("dodaj-u-korpu");
  if (dugmeKorpa) {
    dugmeKorpa.addEventListener("click", () => {
      const kolicinaInput = document.getElementById("kolicina-igra");
      const kolicina = kolicinaInput ? parseInt(kolicinaInput.value, 10) || 1 : 1;
      dodajUKorpu(gameId, kolicina);
      prikaziObavestenje(tekst.dodatoUKorpu);
    });
  }
}
