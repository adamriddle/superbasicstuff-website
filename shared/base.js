{
  const {iso, colors: {T, B}} = window.BA_ART;
  document.body.insertAdjacentHTML('afterbegin', `<svg data-defs width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="dots" width="3.2" height="3.2" patternUnits="userSpaceOnUse"><circle cx="1.6" cy="1.6" r=".75" fill="${T}"/></pattern></defs></svg>`);
  const icon = sw => `<svg viewBox="0 0 100 100" role="img" aria-label="Basic Arcade icon"><rect width="100" height="100" fill="${B}"/><g transform="translate(2.5 2.5) scale(.95)">${iso(sw)}</g></svg>`;
  document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(+(el.dataset.sw || 2.6)));
  const tile = g => `<div class="g g-${g.art}">${window.BA_ART.art[g.art] || ''}<h4>${g.name}</h4><p>${g.kind}</p></div>`;
  document.querySelectorAll('[data-grid]').forEach(el => {
    const from = +(el.dataset.from || 0);
    el.innerHTML = window.SBS_GAMES.slice(from).map(tile).join('');
  });
  // Number every drawing part so the hover loops can move it; parts that carry their own
  // transform get a wrapper group, so the loop moves them without undoing that transform.
  document.querySelectorAll('[data-grid] .g svg').forEach(svg => {
    [...svg.querySelectorAll('*')].forEach((el, i) => {
      if (el.hasAttribute('transform')) {
        const w = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        el.parentNode.insertBefore(w, el); w.appendChild(el); w.dataset.i = i;
      } else el.dataset.i = i;
    });
  });
  // Play a tile's loop while the pointer is over it; on touch screens a tap starts and stops it.
  const tiles = [...document.querySelectorAll('[data-grid] .g')];
  const hover = matchMedia('(hover: hover)').matches;
  tiles.forEach(t => {
    if (hover) {
      t.addEventListener('mouseenter', () => t.classList.add('on'));
      t.addEventListener('mouseleave', () => t.classList.remove('on'));
    } else {
      t.addEventListener('click', () => { const was = t.classList.contains('on'); tiles.forEach(x => x.classList.remove('on')); if (!was) t.classList.add('on'); });
    }
  });
  const foot = `<nav><a href="support.html">Support</a><a href="privacy.html">Privacy policy</a></nav><span>&copy; ${new Date().getFullYear()} Super Basic Stuff. Small games, one pocket.</span>`;
  document.querySelectorAll('[data-foot]').forEach(el => el.innerHTML = foot);
}
