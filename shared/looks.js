// "Pick a look" on the website: tap a theme and the whole page recolors live.
// Uses the app's own theme list and color mapper (theme.js), so the site always matches the app.
{
  const TH = window.BA_THEME, ART = window.BA_ART;
  const box = document.querySelector('[data-looks]');
  if (TH && ART && box) {
    const up = s => s.toUpperCase();
    const swatch = c => `<span class="sw" style="background:${up(c.B)};box-shadow:inset 0 0 0 1.5px ${up(c.T)}"><svg viewBox="0 0 100 100" aria-hidden="true">${ART.iso(2.4)
      .replace(/#357684/g, up(c.T)).replace(/#f2b63c/g, up(c.M)).replace(/#a3cbd3/g, up(c.S))
      .replace(/#eeebe3/g, up(c.B)).replace(/url\(#dots\)/g, up(c.P))}</svg></span>`;
    box.innerHTML = TH.themes.map(t => `<button type="button" class="look" data-id="${t.id}" aria-pressed="false">${swatch(t.c)}<span class="nm">${t.name}</span><span class="nt">${t.note}</span></button>`).join('');

    // Everything the page draws in color, kept in Classic so any theme can be mapped from it
    const styles = [...document.querySelectorAll('head style')].map(el => [el, el.textContent]);
    const drawn = [...document.querySelectorAll('[data-icon],[data-grid],[data-defs]')].map(el => [el, el.innerHTML]);
    const root = document.documentElement;
    const apply = id => {
      const t = TH.themes.find(x => x.id === id) || TH.themes[0], map = TH.mapperFor(t.id), c = t.c;
      styles.forEach(([el, css]) => el.textContent = map(css));
      drawn.forEach(([el, html]) => el.innerHTML = map(html));
      ['T', 'M', 'S', 'B', 'P'].forEach(k => root.style.setProperty('--' + k, c[k]));
      // White store buttons and mustard hovers need readable ink in dark themes
      root.style.setProperty('--btnbg', t.dark ? c.P : '#ffffff');
      root.style.setProperty('--onM', t.dark ? c.B : c.T);
      root.style.colorScheme = t.dark ? 'dark' : 'light';
      box.querySelectorAll('.look').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === t.id));
      try { localStorage.setItem('sbs-theme', t.id); } catch (e) {}
    };
    box.addEventListener('click', e => {
      const b = e.target.closest('.look'); if (!b) return;
      const go = () => apply(b.dataset.id);
      if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(go); else go();
    });
    let saved = 'classic'; try { saved = localStorage.getItem('sbs-theme') || 'classic'; } catch (e) {}
    apply(saved);
  }
}
