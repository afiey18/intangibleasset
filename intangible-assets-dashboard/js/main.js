// =============================================
//  Intangible Assets Dashboard — main.js
//  Financial Accounting | Semester 3
// =============================================

/**
 * toggleCard — buka/tutup asset card (accordion style)
 * Hanya satu kad boleh terbuka pada satu masa.
 * @param {string} id - data-id pada .asset-card
 */
function toggleCard(id) {
  const allCards = document.querySelectorAll('.asset-card');

  allCards.forEach(function (card) {
    if (card.dataset.id === id) {
      // Toggle kad yang diklik
      card.classList.toggle('open');
    } else {
      // Tutup semua kad lain
      card.classList.remove('open');
    }
  });
}
