/* ===================================================================
   pdf-katalog.js — generisanje PDF kataloga igara prikazanih na strani
   Koristi jsPDF biblioteku (učitanu preko CDN-a u <head> svake stranice).
   =================================================================== */

/**
 * Generiše i preuzima PDF katalog na osnovu prosleđenog niza igara.
 * @param {Array} igre - niz objekata igara { name, players, age, duration, price }
 * @param {string} naslov - naslov kataloga (npr. "Katalog igara — Strateške")
 * @param {string} jezik - "sr" ili "en"
 */
function preuzmiPdfKatalog(igre, naslov, jezik) {
  if (typeof window.jspdf === "undefined") {
    prikaziObavestenje(
      jezik === "en" ? "PDF library failed to load." : "PDF biblioteka nije učitana."
    );
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "pt", format: "a4" });

  const bojaTamnoZelena = "#1B4332";
  const bojaCigla = "#9B2C2C";
  const margina = 48;
  let y = 60;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(bojaTamnoZelena);
  doc.text("Kutija Igara", margina, y);

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#2D2A26");
  y += 22;
  doc.text(naslov, margina, y);

  y += 8;
  doc.setDrawColor(bojaCigla);
  doc.setLineWidth(1.2);
  doc.line(margina, y, 545, y);

  y += 28;

  const naslovKolona = jezik === "en"
    ? ["Game", "Players", "Age", "Duration", "Price"]
    : ["Igra", "Broj igrača", "Uzrast", "Trajanje", "Cena"];

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(bojaTamnoZelena);
  doc.text(naslovKolona[0], margina, y);
  doc.text(naslovKolona[1], 250, y);
  doc.text(naslovKolona[2], 340, y);
  doc.text(naslovKolona[3], 410, y);
  doc.text(naslovKolona[4], 490, y);

  y += 6;
  doc.setDrawColor("#d8d0b8");
  doc.setLineWidth(0.7);
  doc.line(margina, y, 545, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor("#2D2A26");

  igre.forEach((igra) => {
    if (y > 770) {
      doc.addPage();
      y = 60;
    }
    const naziv = typeof igra.name === "object" ? igra.name[jezik] : igra.name;
    doc.text(naziv, margina, y, { maxWidth: 190 });
    doc.text(String(igra.players), 250, y);
    doc.text(String(igra.age), 340, y);
    doc.text(String(igra.duration), 410, y);
    doc.text(formatirajCenu(igra.price, jezik), 490, y);
    y += 22;
  });

  y += 20;
  doc.setFontSize(8.5);
  doc.setTextColor("#8a8270");
  doc.text(
    jezik === "en"
      ? `Catalog generated on ${new Date().toLocaleDateString("en-US")} — kutijaigara.rs`
      : `Katalog generisan ${new Date().toLocaleDateString("sr-RS")} — kutijaigara.rs`,
    margina,
    800
  );

  doc.save("kutija-igara-katalog.pdf");
}
