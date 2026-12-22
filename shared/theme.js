// Basic Arcade themes. Loaded first in the app shell and in every game page.
// Every page is drawn in the Classic palette (teal ink, mustard, pale blue, cream). When the player
// picks another theme, this file re-colors each page as it draws: CSS, inline SVG and canvas.
// Each Classic color (an "anchor") maps to the theme's color; shades near an anchor keep their offset.
// Colors written in UPPERCASE hex (#1D2F33) are left alone, for the few places that must not change.
(function () {
  var THEMES = [
    {id: 'classic', name: 'Classic', note: 'Teal and mustard',
      c: {T: '#357684', M: '#f2b63c', S: '#a3cbd3', B: '#eeebe3', P: '#f7f4ec', O: '#e08b4f', D: '#2c6470', W: '#ffffff'}},
    {id: 'night', name: 'Evening', note: 'Cream on deep teal', dark: true,
      c: {T: '#ece8dc', M: '#f2b63c', S: '#3d7c89', B: '#15333b', P: '#1c3f48', O: '#e0895a', D: '#0c2228', W: '#fdfbf5'}},
    {id: 'mono', name: 'Inkwell', note: 'Black and white', grey: true,
      c: {T: '#1c1c1c', M: '#a8a8a8', S: '#d9d9d9', B: '#f3f3f1', P: '#ffffff', O: '#6b6b6b', D: '#2e2e2e', W: '#ffffff'}},
    {id: 'retro', name: 'Voltage', note: 'Neon on midnight', dark: true,
      c: {T: '#3dff8b', M: '#ff3d9e', S: '#45217f', B: '#170f2e', P: '#21173f', O: '#ff7a1f', D: '#0b0718', W: '#ffffff'}},
    {id: 'vibrant', name: 'Vibrant', note: 'Bold poster colors',
      c: {T: '#161616', M: '#ec6a2c', S: '#eea6c4', B: '#f8efe2', P: '#fffaf2', O: '#2a6447', D: '#1f3fae', W: '#ffffff'}},
    {id: 'bright', name: 'Sherbet', note: 'Plum, coral, mint',
      c: {T: '#5a2a82', M: '#ff6b5e', S: '#86e3c8', B: '#fff6f1', P: '#ffffff', O: '#ffb13d', D: '#3b1659', W: '#ffffff'}}
  ];
  var id = 'classic';
  try { id = JSON.parse(localStorage.getItem('ba-profile') || '{}').theme || 'classic'; } catch (e) {}
  var th = THEMES.filter(function (t) { return t.id === id; })[0] || THEMES[0];
  var api = {id: th.id, dark: !!th.dark, colors: th.c, themes: THEMES, map: function (s) { return s; }, mapText: function (s) { return s; }};
  window.BA_THEME = api;
  // Builds the color mapper for any theme (the website uses this to switch themes live)
  function makeMap(th) {
  var KEYS = ['T', 'M', 'S', 'B', 'P', 'O', 'D', 'W'];
  var rgbOf = function (h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var n = parseInt(h, 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  var SRC = KEYS.map(function (k) { return rgbOf(THEMES[0].c[k]); });
  var DST = KEYS.map(function (k) { return rgbOf(th.c[k]); });
  var clamp = function (v) { return Math.max(0, Math.min(255, Math.round(v))); };
  var hex2 = function (v) { return (v < 16 ? '0' : '') + v.toString(16); };
  function mapRGB(r, g, b) {
    var best = 0, bd = 1e9;
    for (var i = 0; i < SRC.length; i++) {
      var dr = r - SRC[i][0], dg = g - SRC[i][1], db = b - SRC[i][2], d = dr * dr + dg * dg + db * db;
      if (d < bd) { bd = d; best = i; }
    }
    var s = SRC[best], t = DST[best];
    // Keep a shade's offset from its anchor; dark themes flip light/dark, so the offset flips with it
    var k = th.dark && (best === 3 || best === 4 || best === 0) ? -1 : 1;
    var out = [clamp(t[0] + (r - s[0]) * k), clamp(t[1] + (g - s[1]) * k), clamp(t[2] + (b - s[2]) * k)];
    if (th.grey) { var y = clamp(out[0] * .299 + out[1] * .587 + out[2] * .114); out = [y, y, y]; }
    return out;
  }
  var cache = {};
  var RE = /#([0-9a-f]{6}|[0-9a-f]{3})\b|rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[,\/]\s*([^)]+?))?\s*\)/g;
  function mapText(s) {
    if (typeof s !== 'string' || s.length > 200000) return s;
    if (cache[s] !== undefined) return cache[s];
    var out = s.replace(RE, function (m, h, r, g, b, a) {
      var c = h ? rgbOf(h) : [+r, +g, +b];
      var o = mapRGB(c[0], c[1], c[2]);
      if (h) return '#' + hex2(o[0]) + hex2(o[1]) + hex2(o[2]);
      return a !== undefined ? 'rgb(' + o.join(' ') + ' / ' + a + ')' : 'rgb(' + o.join(' ') + ')';
    });
    if (s.length < 200) cache[s] = out;
    return out;
  }
    return {mapText: mapText, DST: DST, rgbOf: rgbOf};
  }
  api.mapperFor = function (tid) { var t = THEMES.filter(function (x) { return x.id === tid; })[0] || THEMES[0]; return makeMap(t).mapText; };
  if (th.id === 'classic' || window.BA_THEME_OFF) return;
  var MM = makeMap(th), mapText = MM.mapText, DST = MM.DST, rgbOf = MM.rgbOf;
  api.map = api.mapText = mapText;


  // Ink that reads on the theme's mustard, for labels drawn on mustard pills
  var lum = function (c) { return c.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [.2126, .7152, .0722][i]; }, 0); };
  var contrast = function (a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  var onM = contrast(DST[0], DST[1]) < 3 ? th.c.B : null;
  var isSrc = function (s, k) { return typeof s === 'string' && s.toLowerCase() === THEMES[0].c[k]; };

  // ---- Canvas ----
  try {
    var C = CanvasRenderingContext2D.prototype, NATIVE = {};
    ['fillStyle', 'strokeStyle', 'shadowColor'].forEach(function (p) {
      var d = Object.getOwnPropertyDescriptor(C, p);
      NATIVE[p] = d.set;
      Object.defineProperty(C, p, {configurable: true, get: d.get, set: function (v) {
        if (p === 'fillStyle') this.__src = v;
        d.set.call(this, typeof v === 'string' ? mapText(v) : v);
      }});
    });
    var stop = CanvasGradient.prototype.addColorStop;
    CanvasGradient.prototype.addColorStop = function (o, c) { return stop.call(this, o, mapText(c)); };
    if (onM) {
      // Remember the last solid fill; ink text drawn right on top of a mustard fill gets the readable ink
      ['fill', 'fillRect'].forEach(function (f) {
        var orig = C[f];
        C[f] = function () { this.__under = this.__src; return orig.apply(this, arguments); };
      });
      var ft = C.fillText;
      C.fillText = function () {
        if (!(isSrc(this.__src, 'T') && isSrc(this.__under, 'M'))) return ft.apply(this, arguments);
        NATIVE.fillStyle.call(this, onM);
        var r = ft.apply(this, arguments);
        NATIVE.fillStyle.call(this, mapText(this.__src));
        return r;
      };
    }
  } catch (e) {}

  // ---- DOM: style sheets, inline styles and SVG paint attributes ----
  var ATTRS = ['style', 'fill', 'stroke', 'stop-color', 'color', 'flood-color'];
  var wrote = new WeakMap();
  function fixAttr(el, a) {
    var v = el.getAttribute(a); if (!v) return;
    var w = wrote.get(el); if (w && w[a] === v) return;
    var nv = mapText(v);
    if (!w) { w = {}; wrote.set(el, w); }
    w[a] = nv;
    if (nv !== v) el.setAttribute(a, nv);
  }
  function fixStyle(st) {
    var v = st.textContent; if (!v) return;
    if (wrote.get(st) === v) return;
    var nv = mapText(v); wrote.set(st, nv);
    if (nv !== v) st.textContent = nv;
  }
  var raw = function (el) { return el.closest && el.closest('[data-raw]'); };
  function fixTree(el) {
    if (el.nodeType !== 1) { if (el.parentNode && el.parentNode.nodeName === 'STYLE') fixStyle(el.parentNode); return; }
    if (raw(el)) return;
    if (el.nodeName === 'STYLE') { fixStyle(el); return; }
    for (var i = 0; i < ATTRS.length; i++) if (el.hasAttribute(ATTRS[i])) fixAttr(el, ATTRS[i]);
    var all = el.querySelectorAll('style,[style],[fill],[stroke],[stop-color],[color],[flood-color]');
    for (var j = 0; j < all.length; j++) {
      var n = all[j]; if (raw(n)) continue;
      if (n.nodeName === 'STYLE') fixStyle(n);
      else for (var k = 0; k < ATTRS.length; k++) if (n.hasAttribute(ATTRS[k])) fixAttr(n, ATTRS[k]);
    }
  }
  var mo = new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.type === 'attributes') { if (!raw(m.target)) fixAttr(m.target, m.attributeName); }
      else if (m.target.nodeName === 'STYLE') fixStyle(m.target);
      else for (var j = 0; j < m.addedNodes.length; j++) fixTree(m.addedNodes[j]);
    }
    if (onM) queueInk();
  });
  mo.observe(document.documentElement, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS});

  // DOM labels in ink on a mustard background get the readable ink in themes where ink on mustard is faint
  var inkT = null, inkQ = 0;
  function queueInk() { if (!inkQ) inkQ = setTimeout(fixInk, 60); }
  function fixInk() {
    inkQ = 0;
    var mu = 'rgb(' + DST[1].join(', ') + ')', tk = 'rgb(' + DST[0].join(', ') + ')';
    var els = document.body ? document.body.querySelectorAll('button,a,b,span,div,p,label') : [];
    for (var i = 0; i < els.length; i++) {
      var cs = getComputedStyle(els[i]);
      if (cs.backgroundColor === mu && cs.color === tk) els[i].style.setProperty('color', onM.toUpperCase());
    }
  }
  document.addEventListener('DOMContentLoaded', function () { fixTree(document.documentElement); if (onM) fixInk(); });
})();
