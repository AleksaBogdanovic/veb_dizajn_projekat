/* ===================================================================
   game-detail.js — logika za stranicu pojedinačne igre:
   prikaz podataka, ocenjivanje, komentari, dodavanje u korpu
   jQuery verzija.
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
    const $kontejnerProsek = $("#prosecna-ocena-prikaz");
    if ($kontejnerProsek.length) {
      if (broj === 0) {
        $kontejnerProsek.html(`<span class="text-muted">${tekst.bezOcena}</span>`);
      } else {
        $kontejnerProsek.html(`${htmlZvezdice(prosek)} <strong>${prosek.toFixed(1)}</strong> <span class="text-muted">(${broj} ${broj === 1 ? tekst.ocena : tekst.ocene})</span>`);
      }
    }
  }

  function osveziPrikazKomentara() {
    const $lista = $("#lista-komentara");
    if ($lista.length === 0) return;
    const komentari = ucitajKomentare(gameId);
    if (komentari.length === 0) {
      $lista.html(`<p class="text-muted">${tekst.bezKomentara}</p>`);
      return;
    }
    const html = komentari.map((k) => `
      <div class="komentar-item">
        <div class="d-flex justify-content-between">
          <span class="komentar-autor">${escapeHtml(k.autor)}</span>
          <span class="komentar-datum">${k.datum}</span>
        </div>
        <p class="mb-0 mt-1">${escapeHtml(k.tekst)}</p>
      </div>
    `).join("");
    $lista.html(html);
  }

  function escapeHtml(str) {
    return $("<div>").text(str).html();
  }

  osveziPrikazOcena();
  osveziPrikazKomentara();

  // ----- Ocenjivanje zvezdicama -----
  let izabranaOcena = 0;
  const $zvezdiceInput = $("#star-input-ocena .star");
  $zvezdiceInput.on("click", function () {
    izabranaOcena = parseInt($(this).data("vrednost"), 10);
    $zvezdiceInput.each(function () {
      $(this).toggleClass("active", parseInt($(this).data("vrednost"), 10) <= izabranaOcena);
    });
  });

  const $formaOcena = $("#forma-ocena");
  if ($formaOcena.length) {
    $formaOcena.on("submit", function (e) {
      e.preventDefault();
      if (izabranaOcena < 1) {
        prikaziObavestenje(tekst.molimoOcenu);
        return;
      }
      dodajOcenu(gameId, izabranaOcena);
      osveziPrikazOcena();
      prikaziObavestenje(tekst.hvalaZaOcenu);
      izabranaOcena = 0;
      $zvezdiceInput.removeClass("active");
    });
  }

  // ----- Komentari -----
  const $formaKomentar = $("#forma-komentar");
  if ($formaKomentar.length) {
    $formaKomentar.on("submit", function (e) {
      e.preventDefault();
      const $autorInput = $("#komentar-autor");
      const $tekstInput = $("#komentar-tekst");
      if (!$tekstInput.val().trim()) {
        prikaziObavestenje(tekst.molimoKomentar);
        return;
      }
      dodajKomentar(gameId, $autorInput.val().trim(), $tekstInput.val().trim());
      osveziPrikazKomentara();
      prikaziObavestenje(tekst.hvalaZaKomentar);
      $formaKomentar[0].reset();
    });
  }

  // ----- Dodavanje u korpu -----
  const $dugmeKorpa = $("#dodaj-u-korpu");
  if ($dugmeKorpa.length) {
    $dugmeKorpa.on("click", () => {
      const $kolicinaInput = $("#kolicina-igra");
      const kolicina = $kolicinaInput.length ? parseInt($kolicinaInput.val(), 10) || 1 : 1;
      dodajUKorpu(gameId, kolicina);
      prikaziObavestenje(tekst.dodatoUKorpu);
    });
  }
}
