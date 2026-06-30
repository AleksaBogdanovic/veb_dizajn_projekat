/* ===================================================================
   common.js — zajedničke funkcije za sve stranice
   =================================================================== */

/**
 * Prikazuje kratko toast obaveštenje u donjem desnom uglu ekrana.
 * @param {string} poruka - tekst koji se prikazuje korisniku
 */
function prikaziObavestenje(poruka) {
  let toast = document.querySelector(".toast-obavestenje");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast-obavestenje";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = poruka;
  toast.classList.add("show");
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/**
 * Ažurira broj stavki u korpi prikazan u ikoni korpe u headeru.
 * Oslanja se na cart.js (funkcija ukupanBrojStavkiKorpe).
 */
function azurirajBedzKorpe() {
  const bedz = document.querySelector(".cart-badge");
  if (!bedz) return;
  const broj = typeof ukupanBrojStavkiKorpe === "function" ? ukupanBrojStavkiKorpe() : 0;
  bedz.textContent = broj;
  bedz.style.display = broj > 0 ? "flex" : "none";
}

document.addEventListener("DOMContentLoaded", azurirajBedzKorpe);
