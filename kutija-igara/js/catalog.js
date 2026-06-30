/* ===================================================================
   catalog.js — logika za stranice kataloga (filtriranje, sortiranje,
   pretraga, render kartica igara, priprema podataka za PDF export)
   =================================================================== */

/**
 * Inicijalizuje katalog stranicu za jednu grupu igara.
 * @param {Object} opcije
 * @param {string} opcije.groupKey - ključ grupe ("porodicne" | "strateske" | "zabavne")
 * @param {string} opcije.jezik - "sr" ili "en"
 * @param {string} opcije.jsonPutanja - putanja do data/games.json
 * @param {string} opcije.kontejnerId - id elementa u koji se renderuju kartice
 * @param {string} opcije.detaljPrefiks - prefiks fajla za detalj stranicu (npr. "igra-" ili "game-")
 * @param {string} opcije.imgPrefiks - prefiks putanje do slika (npr. "img/" ili "../img/")
 */
async function inicijalizujKatalog(opcije) {
  const { groupKey, jezik, jsonPutanja, kontejnerId, detaljPrefiks, imgPrefiks } = opcije;
  const kontejner = document.getElementById(kontejnerId);
  const poljePretraga = document.getElementById("pretraga-igre");
  const poljeSortiranje = document.getElementById("sortiranje-igre");
  const dugmePdf = document.getElementById("preuzmi-pdf");
  const brojRezultata = document.getElementById("broj-rezultata");

  let igreGrupe = [];
  let nazivGrupe = { sr: "", en: "" };

  try {
    const podaci = await ucitajIgre(jsonPutanja);
    igreGrupe = podaci[groupKey].games;
    nazivGrupe = { sr: podaci[groupKey].sr, en: podaci[groupKey].en };
  } catch (e) {
    console.error(e);
    kontejner.innerHTML = `<div class="col-12 text-muted text-center py-5">${jezik === "en" ? "Could not load games." : "Igre nije moguće učitati."}</div>`;
    return;
  }

  function prikaziKartice() {
    const upit = (poljePretraga.value || "").toLowerCase().trim();
    const sortVrednost = poljeSortiranje.value;

    let filtrirane = igreGrupe.filter((g) => g.name[jezik].toLowerCase().includes(upit));

    filtrirane.sort((a, b) => {
      switch (sortVrednost) {
        case "naziv-az": return a.name[jezik].localeCompare(b.name[jezik]);
        case "naziv-za": return b.name[jezik].localeCompare(a.name[jezik]);
        case "cena-rastuce": return a.price - b.price;
        case "cena-opadajuce": return b.price - a.price;
        default: return 0;
      }
    });

    if (brojRezultata) {
      brojRezultata.textContent = jezik === "en"
        ? `${filtrirane.length} game(s) found`
        : `${filtrirane.length} igara pronađeno`;
    }

    if (filtrirane.length === 0) {
      kontejner.innerHTML = `<div class="col-12 text-muted text-center py-5">${jezik === "en" ? "No games match your search." : "Nema igara koje odgovaraju pretrazi."}</div>`;
      return;
    }

    kontejner.innerHTML = filtrirane.map((g) => {
      const prosek = prosecnaOcena(g.id);
      const broj = brojOcena(g.id);
      const opisOcene = broj > 0
        ? `<span class="text-muted small">(${broj})</span>`
        : `<span class="text-muted small">${jezik === "en" ? "no ratings yet" : "bez ocena"}</span>`;
      return `
        <div class="col-md-6 col-lg-4">
          <div class="kartica-igre">
            <img src="${imgPrefiks}games/${g.img}" class="kartica-img" alt="${jezik === 'en' ? 'Box of ' + g.name.en : 'Kutija igre ' + g.name.sr}" loading="lazy">
            <div class="kartica-body">
              <h3>${g.name[jezik]}</h3>
              <div class="mb-1">${htmlZvezdice(prosek)} ${opisOcene}</div>
              <p class="kartica-desc">${g.shortDesc[jezik]}</p>
              <div class="kartica-meta">
                <span>👥 ${g.players}</span>
                <span>🎯 ${g.age}</span>
                <span>⏱ ${g.duration}</span>
              </div>
              <div class="kartica-footer">
                <span class="cena">${formatirajCenu(g.price, jezik)}</span>
                <a href="${detaljPrefiks}${g.id}.html" class="btn btn-outline-kutija btn-sm">${jezik === "en" ? "Details" : "Detalji"}</a>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  poljePretraga.addEventListener("input", prikaziKartice);
  poljeSortiranje.addEventListener("change", prikaziKartice);

  if (dugmePdf) {
    dugmePdf.addEventListener("click", () => {
      const naslov = jezik === "en"
        ? `Catalog — ${nazivGrupe.en} games`
        : `Katalog — ${nazivGrupe.sr} igre`;
      preuzmiPdfKatalog(igreGrupe, naslov, jezik);
    });
  }

  prikaziKartice();
}
