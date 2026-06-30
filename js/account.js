/* ===================================================================
   account.js — logika za stranicu "Moj nalog": prikaz korpe,
   izmena količina, uklanjanje, finalizacija kupovine, istorija porudžbina
   jQuery verzija.
   =================================================================== */

async function inicijalizujMojNalog(opcije) {
  const { jezik, jsonPutanja, imgPrefiks } = opcije;

  const tekst = {
    sr: {
      praznaKorpaNaslov: "Vaša korpa je prazna",
      praznaKorpaOpis: "Pregledajte katalog i dodajte igre koje vam se sviđaju.",
      pogledajKatalog: "Pogledaj katalog",
      naziv: "Naziv",
      kolicina: "Količina",
      cenaPoKomadu: "Cena po komadu",
      ukupno: "Ukupno",
      ukloni: "Ukloni",
      finalizujKupovinu: "Finalizuj kupovinu",
      ukupnaCenaPorudzbine: "Ukupna cena porudžbine",
      kupovinaUspesna: "Porudžbina je uspešno poslata. Hvala na kupovini!",
      bezIstorije: "Još nemate prethodnih porudžbina.",
      porudzbinaOd: "Porudžbina od",
    },
    en: {
      praznaKorpaNaslov: "Your cart is empty",
      praznaKorpaOpis: "Browse the catalog and add the games you like.",
      pogledajKatalog: "View catalog",
      naziv: "Name",
      kolicina: "Quantity",
      cenaPoKomadu: "Unit price",
      ukupno: "Total",
      ukloni: "Remove",
      finalizujKupovinu: "Checkout",
      ukupnaCenaPorudzbine: "Order total",
      kupovinaUspesna: "Order placed successfully. Thank you for your purchase!",
      bezIstorije: "You have no previous orders yet.",
      porudzbinaOd: "Order from",
    },
  }[jezik];

  const katalogLink = jezik === "en" ? "catalog-family.html" : "katalog-porodicne.html";

  let podaciIgara;
  try {
    podaciIgara = await ucitajIgre(jsonPutanja);
  } catch (e) {
    console.error(e);
    return;
  }

  function renderujKorpu() {
    const $kontejner = $("#korpa-sadrzaj");
    const korpa = ucitajKorpu();

    if (korpa.length === 0) {
      $kontejner.html(`
        <div class="prazna-korpa">
          <div class="prazna-ikona">🛒</div>
          <h3>${tekst.praznaKorpaNaslov}</h3>
          <p>${tekst.praznaKorpaOpis}</p>
          <a href="${katalogLink}" class="btn-cigla">${tekst.pogledajKatalog}</a>
        </div>`);
      return;
    }

    let ukupnaCena = 0;
    const stavkeHtml = korpa.map((stavka) => {
      const igra = nadjiIgruPoId(podaciIgara, stavka.id);
      if (!igra) return "";
      const podcena = igra.price * stavka.kolicina;
      ukupnaCena += podcena;
      return `
        <div class="korpa-stavka" data-id="${stavka.id}">
          <img src="${imgPrefiks}games/${igra.img}" alt="${igra.name[jezik]}">
          <div class="flex-grow-1">
            <strong>${igra.name[jezik]}</strong>
            <div class="text-muted small">${formatirajCenu(igra.price, jezik)} ${jezik === "en" ? "each" : "po komadu"}</div>
          </div>
          <input type="number" class="form-control kolicina-input" value="${stavka.kolicina}" min="1" max="20" data-id="${stavka.id}" aria-label="${tekst.kolicina}">
          <strong class="cena" style="min-width:110px; text-align:right;">${formatirajCenu(podcena, jezik)}</strong>
          <button class="btn btn-sm btn-outline-kutija ukloni-stavka" data-id="${stavka.id}" aria-label="${tekst.ukloni} ${igra.name[jezik]}">✕</button>
        </div>`;
    }).join("");

    $kontejner.html(`
      ${stavkeHtml}
      <div class="d-flex justify-content-between align-items-center mt-4 pt-3" style="border-top:2px solid var(--boja-tamno-zelena);">
        <span class="fs-5">${tekst.ukupnaCenaPorudzbine}:</span>
        <span class="fs-4 cena">${formatirajCenu(ukupnaCena, jezik)}</span>
      </div>
      <div class="text-end mt-3">
        <button id="dugme-finalizuj" class="btn-cigla">✅ ${tekst.finalizujKupovinu}</button>
      </div>`);

    $kontejner.find(".kolicina-input").on("change", function () {
      const $input = $(this);
      postaviKolicinu($input.data("id"), $input.val());
      renderujKorpu();
    });

    $kontejner.find(".ukloni-stavka").on("click", function () {
      ukloniIzKorpe($(this).data("id"));
      renderujKorpu();
      prikaziObavestenje(jezik === "en" ? "Item removed." : "Stavka je uklonjena.");
    });

    $("#dugme-finalizuj").on("click", () => {
      const stavkeSaDetaljima = korpa.map((stavka) => {
        const igra = nadjiIgruPoId(podaciIgara, stavka.id);
        return {
          id: stavka.id,
          naziv: igra ? igra.name[jezik] : stavka.id,
          kolicina: stavka.kolicina,
          cena: igra ? igra.price : 0,
        };
      });
      finalizujKupovinu(stavkeSaDetaljima, ukupnaCena);
      renderujKorpu();
      renderujIstoriju();
      prikaziObavestenje(tekst.kupovinaUspesna);
    });
  }

  function renderujIstoriju() {
    const $kontejner = $("#istorija-sadrzaj");
    const istorija = ucitajIstorijuPorudzbina();

    if (istorija.length === 0) {
      $kontejner.html(`<p class="text-muted">${tekst.bezIstorije}</p>`);
      return;
    }

    const html = istorija.map((porudzbina) => `
      <div class="narudzbina-kartica">
        <div class="narudzbina-header">
          <span>${tekst.porudzbinaOd} ${porudzbina.datum}</span>
          <span class="cena">${formatirajCenu(porudzbina.ukupno, jezik)}</span>
        </div>
        <ul class="list-unstyled mb-0 small">
          ${porudzbina.stavke.map((s) => `<li>${s.kolicina} × ${s.naziv} — ${formatirajCenu(s.cena * s.kolicina, jezik)}</li>`).join("")}
        </ul>
      </div>
    `).join("");
    $kontejner.html(html);
  }

  renderujKorpu();
  renderujIstoriju();
}
