// Shared bits: the dots pattern every drawing uses, and the app icon.
(function () {
  const {iso, colors: {B}} = window.BA_ART;
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="dots" width="3.2" height="3.2" patternUnits="userSpaceOnUse"><circle cx="1.6" cy="1.6" r=".75" style="fill:var(--T)"/></pattern></defs></svg>`);
  window.SBS_ICON = (label) => `<svg viewBox="0 0 100 100" role="img" aria-label="${label || 'Basic Arcade icon'}"><rect width="100" height="100" fill="${B}"/><g transform="translate(2.5 2.5) scale(.95)">${iso(2.6)}</g></svg>`;
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = window.SBS_ICON(el.dataset.icon); });
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
