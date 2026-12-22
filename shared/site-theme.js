// Carries the look picked on the home page ("Six looks", saved as 'sbs-theme') to every page.
// Loaded in <head> after theme.js, so the colors are set before the page first draws.
{
  const TH = window.BA_THEME, root = document.documentElement;
  const saved = () => { try { return localStorage.getItem('sbs-theme'); } catch (e) { return null; } };
  const find = id => TH.themes.find(t => t.id === id) || TH.themes[0];
  // Text on the colored boxes: Classic keeps its dark teal, the rest use whichever theme color reads best
  const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + .05) / (Math.min(lum(a), lum(b)) + .05);
  const onS = t => t.id === 'classic' ? '#17424c' : ratio(t.c.T, t.c.S) >= 4.5 ? t.c.T
    : [t.c.T, t.c.D, t.c.W].sort((a, b) => ratio(b, t.c.S) - ratio(a, t.c.S))[0];
  const vars = t => {
    ['T', 'M', 'S', 'B', 'P'].forEach(k => root.style.setProperty('--' + k, t.c[k]));
    root.style.setProperty('--onS', onS(t));
    root.style.colorScheme = t.dark ? 'dark' : 'light';
  };
  vars(find(saved()));

  // Privacy and support: recolor the drawing too, and keep up if the look changes in another tab or before Back
  addEventListener('DOMContentLoaded', () => {
    const art = [...document.querySelectorAll('svg.art')].map(el => [el, el.innerHTML]);
    if (!art.length) return;
    const apply = () => {
      const t = find(saved()), map = TH.mapperFor(t.id);
      vars(t);
      art.forEach(([el, svg]) => { el.innerHTML = map(svg); });
    };
    apply();
    addEventListener('pageshow', e => { if (e.persisted) apply(); });
    addEventListener('storage', e => { if (e.key === 'sbs-theme' || e.key === null) apply(); });
  });
}
