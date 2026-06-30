/* ===================================================================
   common.js — zajedničke funkcije za sve stranice (jQuery verzija)
   =================================================================== */

/**
 * Prikazuje kratko toast obaveštenje u donjem desnom uglu ekrana.
 * @param {string} poruka - tekst koji se prikazuje korisniku
 */
function prikaziObavestenje(poruka) {
  let $toast = $(".toast-obavestenje");
  if ($toast.length === 0) {
    $toast = $("<div>", {
      class: "toast-obavestenje",
      role: "status",
      "aria-live": "polite"
    });
    $("body").append($toast);
  }
  $toast.text(poruka);
  $toast.addClass("show");

  clearTimeout($toast.data("timeout"));
  const noviTajmer = setTimeout(() => {
    $toast.removeClass("show");
  }, 2600);
  $toast.data("timeout", noviTajmer);
}

/**
 * Ažurira broj stavki u korpi prikazan u ikoni korpe u headeru.
 * Oslanja se na cart.js (funkcija ukupanBrojStavkiKorpe).
 */
function azurirajBedzKorpe() {
  const $bedz = $(".cart-badge");
  if ($bedz.length === 0) return;
  const broj = typeof ukupanBrojStavkiKorpe === "function" ? ukupanBrojStavkiKorpe() : 0;
  $bedz.text(broj);
  $bedz.css("display", broj > 0 ? "flex" : "none");
}

$(document).ready(function () {
  azurirajBedzKorpe();
});
