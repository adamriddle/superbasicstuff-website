// Tile art for the home screen, taken from the Basic Arcade home page (arcade/index.html).
// Each key is the "art" name used in lineup.json. Add a key here when you add a game.
window.BA_ART = (() => {
const T = '#357684', M = '#f2b63c', S = '#a3cbd3', B = '#eeebe3', D = 'url(#dots)';
const line = `fill="none" stroke="${T}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"`;
function iso(sw = 1.6) {
  const s = 34, cx = s * .866, cy = s * .5;
  const faces = [[[50,50-s],[cx,cy],[-cx,cy],M],[[50-cx,50-s+cy],[cx,cy],[0,s],S],[[50,50],[cx,-cy],[0,s],D]];
  const P = (o,u,v,a,b) => [o[0]+a/3*u[0]+b/3*v[0], o[1]+a/3*u[1]+b/3*v[1]].map(n => n.toFixed(2)).join(',');
  let out = '';
  for (const [o,u,v,fill] of faces) {
    const quad = `${P(o,u,v,0,0)} ${P(o,u,v,3,0)} ${P(o,u,v,3,3)} ${P(o,u,v,0,3)}`;
    out += `<polygon points="${quad}" fill="${fill === D ? B : fill}"/>`;
    if (fill === D) out += `<polygon points="${quad}" fill="${D}"/>`;
    for (let k = 1; k < 3; k++) out += `<path d="M${P(o,u,v,k,0)} L${P(o,u,v,k,3)} M${P(o,u,v,0,k)} L${P(o,u,v,3,k)}" stroke="${T}" stroke-width="${sw}"/>`;
  }
  out += `<polygon points="50,${50-s} ${50+cx},${50-s+cy} ${50+cx},${50+cy} 50,${50+s} ${50-cx},${50+cy} ${50-cx},${50-s+cy}" fill="none" stroke="${T}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M${50-cx},${50-s+cy} L50,50 L${50+cx},${50-s+cy} M50,50 V${50+s}" fill="none" stroke="${T}" stroke-width="${sw}"/>`;
  return out;
}
const art = {
  stack: `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${[[40,8],[56,8],[56,24],[56,40]].map(([x,y]) => `<rect x="${x}" y="${y}" width="16" height="16" fill="${M}" stroke="${T}" stroke-width="1.6"/>`).join('')}
    <path d="M48 62 v6 M64 62 v6" stroke="${T}" stroke-width="1.4" stroke-dasharray="2 3" stroke-linecap="round"/>
    ${[[8,72,T],[24,72,D],[72,72,'none'],[8,88,'none'],[24,88,T],[40,88,D],[56,88,D],[72,88,T]].map(([x,y,f]) =>
      `<rect x="${x}" y="${y}" width="16" height="16" fill="${f}" stroke="${T}" stroke-width="1.6"/>`).join('')}
  </svg>`,
  bike: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M0 90 Q28 72 52 82 T100 74 V100 H0Z" fill="${D}"/><path d="M0 90 Q28 72 52 82 T100 74" ${line}/>
    <g transform="rotate(-12 50 62)">
      <circle cx="26" cy="68" r="13" ${line}/><circle cx="26" cy="68" r="3" fill="${T}"/>
      <circle cx="74" cy="68" r="13" ${line}/><circle cx="74" cy="68" r="3" fill="${T}"/>
      <path d="M26 68 L42 52 L62 52 L74 68 M62 52 L57 38 L67 35" ${line}/>
      <rect x="38" y="46" width="24" height="8" rx="4" fill="${S}" stroke="${T}" stroke-width="1.6"/>
      <path d="M49 34 L45 46 M49 37 L60 39" ${line}/>
      <rect x="44" y="21" width="12" height="13" rx="2" fill="${M}" stroke="${T}" stroke-width="1.6"/>
      <circle cx="50" cy="22" r="8" fill="${T}"/>
    </g>
  </svg>`,
  maze: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M8 8H92V92H8Z M30 8V50 M8 70H50 M50 30H70V70 M70 50H92 M30 92V70 M50 50V70" ${line} stroke-width="2"/>
    ${[[19,50],[40,81],[60,81],[81,81],[60,19],[81,30]].map(([x,y]) => `<path d="M${x} ${y-3.4}L${x+.9} ${y-.9}L${x+3.4} ${y}L${x+.9} ${y+.9}L${x} ${y+3.4}L${x-.9} ${y+.9}L${x-3.4} ${y}L${x-.9} ${y-.9}Z" fill="${T}"/>`).join('')}
    <circle cx="19" cy="28" r="5" fill="${S}" stroke="${T}" stroke-width="1.3"/><path d="M19 25.2L19.8 27.2L21.9 27.3L20.3 28.6L20.8 30.6L19 29.5L17.2 30.6L17.7 28.6L16.1 27.3L18.2 27.2Z" fill="${T}"/>
    <g transform="translate(40 46) rotate(-90)" stroke="${T}" stroke-width="1.5" stroke-linejoin="round">
      <path d="M-4 -2.5 L-9 -6 L-8 -1.5Z M-4 2.5 L-9 6 L-8 1.5Z" fill="${S}"/>
      <path d="M-6 -1.6 L-11 0 L-6 1.6Z" fill="${B}"/>
      <path d="M9 0 Q6 -4 1.5 -3.8 L-6 -2.8 V2.8 L1.5 3.8 Q6 4 9 0Z" fill="${M}"/>
      <circle cx="1" cy="0" r="1.6" fill="${B}" stroke-width="1"/>
    </g>
    <path d="M80.5 52.5 Q86.5 53 87 59 Q88 65 82 67 Q76 68.5 73.5 64 Q71.5 58.5 75 55 Q77 52.5 80.5 52.5Z" fill="${D}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="77.5" cy="60" r="1.2" fill="${T}"/><circle cx="83" cy="60" r="1.2" fill="${T}"/>
  </svg>`,
  loco: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M0 80 H100" ${line}/>
    ${[4,16,28,40,52,64,76,88].map(x => `<path d="M${x} 84 h6" stroke="${T}" stroke-width="1.4" stroke-linecap="round"/>`).join('')}
    <circle cx="82" cy="20" r="3.5" fill="#f7f4ec" stroke="${T}" stroke-width="1.3"/><circle cx="90" cy="12" r="5" fill="#f7f4ec" stroke="${T}" stroke-width="1.3"/>
    <path d="M14 16 L15.8 20.4 L20.5 20.6 L16.8 23.5 L18 28 L14 25.4 L10 28 L11.2 23.5 L7.5 20.6 L12.2 20.4Z" fill="${S}" stroke="${T}" stroke-width="1.2" stroke-linejoin="round"/>
    <rect x="2" y="60" width="24" height="14" fill="${D}" stroke="${T}" stroke-width="1.6"/>
    <rect x="8" y="52" width="10" height="8" fill="${S}" stroke="${T}" stroke-width="1.4"/>
    <rect x="30" y="58" width="24" height="16" fill="${S}" stroke="${T}" stroke-width="1.6"/>
    <rect x="35" y="50" width="9" height="8" fill="#f7f4ec" stroke="${T}" stroke-width="1.4"/><rect x="44" y="52" width="7" height="6" fill="${S}" stroke="${T}" stroke-width="1.4"/>
    <path d="M26 68 H30 M54 68 H58" ${line}/>
    <rect x="58" y="54" width="24" height="20" rx="3" fill="${M}" stroke="${T}" stroke-width="1.6"/>
    <rect x="58" y="40" width="14" height="16" fill="${S}" stroke="${T}" stroke-width="1.6"/><rect x="62" y="44" width="6" height="6" fill="#f7f4ec" stroke="${T}" stroke-width="1.3"/>
    <path d="M55 40 H75" stroke="${T}" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="76" y="40" width="6" height="14" fill="${T}"/>
    <path d="M82 62 L92 74 H82Z" fill="${T}"/>
    ${[[8,76],[20,76],[36,76],[48,76],[64,76],[76,76]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="#f7f4ec" stroke="${T}" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="1.2" fill="${T}"/>`).join('')}
  </svg>`,
  brick: `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${[0,1,2].map(r => [0,1,2,3].map(c => {
      const f = (r === 0 && c === 2) ? T : (r === 1 && c === 1) ? D : (r === 2 && c === 3) ? 'none' : S;
      return `<rect x="${6 + c*22.5}" y="${8 + r*12}" width="19.5" height="9" rx="3" fill="${f}" stroke="${T}" stroke-width="1.5"/>`;
    }).join('')).join('')}
    <rect x="70" y="32" width="19.5" height="9" rx="3" fill="${B}" stroke="${T}" stroke-width="1" stroke-dasharray="2 2.5"/>
    <path d="M28 76 L38 58 L48 44" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round" opacity=".7"/>
    <circle cx="50" cy="41" r="5" fill="#f7f4ec" stroke="${T}" stroke-width="1.6"/>
    <rect x="72" y="52" width="13" height="7" rx="3.5" fill="${S}" stroke="${T}" stroke-width="1.4"/><path d="M78.5 62 v4 M78.5 46 v-2" stroke="${T}" stroke-width="1.2" stroke-dasharray="1.5 2.5" stroke-linecap="round"/>
    <rect x="16" y="84" width="34" height="7" rx="3.5" fill="${M}" stroke="${T}" stroke-width="1.6"/>
    <rect x="16" y="84" width="7" height="7" rx="3.5" fill="${T}"/><rect x="43" y="84" width="7" height="7" rx="3.5" fill="${T}"/>
  </svg>`,
  hop: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="0" y="8" width="100" height="26" fill="${S}"/><path d="M0 8 H100 M0 34 H100" ${line}/>
    <rect x="44" y="15" width="34" height="11" rx="5.5" fill="#f7f4ec" stroke="${T}" stroke-width="1.5"/><path d="M52 18 h8 M64 23 h7" stroke="${T}" stroke-width="1.1" stroke-linecap="round"/>
    <g transform="rotate(-14 18 20)"><rect x="16.5" y="10.5" width="3" height="2" rx=".6" fill="${T}"/><rect x="13" y="12" width="10" height="16" rx="2" fill="${S}" stroke="${T}" stroke-width="1.3"/><path d="M19 14.5 L15.8 20.5 H18.6 L17 25.5 L20.6 19 H17.8Z" fill="#f7f4ec" stroke="${T}" stroke-width="1" stroke-linejoin="round"/></g>
    <path d="M0 42 H100 M0 76 H100" ${line}/><path d="M4 59 H96" stroke="${T}" stroke-width="1.4" stroke-dasharray="6 6" stroke-linecap="round"/>
    <path d="M16 54 V46 Q16 44 18 44 H30 L35 49 H40 Q42 49 42 51 V54Z" fill="${T}"/>
    <rect x="20" y="46" width="8" height="4" rx="1" fill="${S}"/>
    <circle cx="22" cy="55" r="3" fill="${B}" stroke="${T}" stroke-width="1.4"/><circle cx="37" cy="55" r="3" fill="${B}" stroke="${T}" stroke-width="1.4"/>
    <rect x="0" y="76" width="100" height="24" fill="${D}" opacity=".6"/>
    <g stroke="${T}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M66 80 V74" fill="none"/><circle cx="66" cy="72.5" r="2" fill="${S}"/>
      <rect x="53.5" y="85" width="3.5" height="6" rx="1" fill="${S}"/><rect x="75" y="85" width="3.5" height="6" rx="1" fill="${S}"/>
      <rect x="56.5" y="80" width="19" height="16" rx="4" fill="${M}"/>
      <circle cx="62" cy="86" r="2.8" fill="#f7f4ec"/><circle cx="70" cy="86" r="2.8" fill="#f7f4ec"/>
      <rect x="61.5" y="91" width="9" height="3" rx="1" fill="#f7f4ec" stroke-width="1.2"/>
    </g>
    <circle cx="62" cy="85.4" r="1.1" fill="${T}"/><circle cx="70" cy="85.4" r="1.1" fill="${T}"/>
  </svg>`,
  bugs: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M52 16 Q74 4 96 12" fill="none" stroke="${T}" stroke-width="1.3" opacity=".55"/>
    <circle cx="74" cy="22" r="15" fill="${S}" stroke="${T}" stroke-width="1.5"/>
    <path d="M74 7 A15 15 0 0 1 74 37 A10 15 0 0 0 74 7Z" fill="${D}"/>
    <path d="M52 28 Q74 38 96 18" fill="none" stroke="${T}" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="94" cy="40" r="3" fill="#f7f4ec" stroke="${T}" stroke-width="1.2"/>
    ${[[14,12,4],[30,24,3],[8,52,3],[92,60,3.5]].map(([x,y,r]) => `<path d="M${x} ${y-r} L${x+r*.3} ${y-r*.3} L${x+r} ${y} L${x+r*.3} ${y+r*.3} L${x} ${y+r} L${x-r*.3} ${y+r*.3} L${x-r} ${y} L${x-r*.3} ${y-r*.3}Z" fill="${T}"/>`).join('')}
    <circle cx="22" cy="40" r="1" fill="${T}"/><circle cx="60" cy="56" r="1" fill="${T}"/><circle cx="40" cy="8" r="1" fill="${T}"/>
    <g stroke="${T}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M33 40 Q33 30 42 30 Q51 30 51 40Z" fill="#f7f4ec"/>
      <ellipse cx="42" cy="42" rx="18" ry="6" fill="${S}"/>
    </g>
    <ellipse cx="42" cy="42" rx="17" ry="5" fill="${D}" opacity=".6"/>
    <circle cx="32" cy="42.5" r="1.8" fill="#f7f4ec" stroke="${T}" stroke-width="1"/><circle cx="42" cy="43.5" r="1.8" fill="${T}"/><circle cx="52" cy="42.5" r="1.8" fill="#f7f4ec" stroke="${T}" stroke-width="1"/>
    <path d="M42 56 l2 3 l-2 3 l2 3" fill="none" stroke="${T}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M50 66 V58" stroke="${T}" stroke-width="2" stroke-dasharray="3 3" stroke-linecap="round"/>
    <path d="M12 80 V74 H16 V71 H32 V74 H36 V80Z" fill="${S}" stroke="${T}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M64 80 V74 H68 V71 H84 V74 H88 V80Z" fill="${S}" stroke="${T}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M38 92 Q38 80 50 80 Q62 80 62 92Z" fill="${M}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
    <rect x="47.5" y="72" width="5" height="9" rx="2" fill="${T}"/>
    <path d="M4 92 H96" ${line}/>
  </svg>`,
  lander: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M0 74 L10 66 L18 72 L26 60 L34 70 L40 64 L46 82 H74 L80 68 L88 74 L100 62 V100 H0Z" fill="${D}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M46 82 H74" stroke="${T}" stroke-width="3" stroke-linecap="round"/>
    <path d="M50 82 v-3 M70 82 v-3" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>
    <g transform="rotate(-10 58 36)" stroke="${T}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M48 44 L42 56 M68 44 L74 56 M39 56 h6 M71 56 h6" fill="none"/>
      <rect x="46" y="38" width="24" height="8" rx="2" fill="${D}"/>
      <path d="M48 38 Q48 22 58 22 Q68 22 68 38Z" fill="${M}"/>
      <circle cx="58" cy="31" r="4" fill="#f7f4ec"/>
      <path d="M54 46 L58 52 L62 46" fill="#f7f4ec"/>
    </g>
    <path d="M50 58 v4 M56 60 v5" stroke="${T}" stroke-width="1.3" stroke-dasharray="1.5 2.5" stroke-linecap="round"/>
    <path d="M18 14 L20 19 L25.5 19.2 L21.2 22.6 L22.7 28 L18 24.8 L13.3 28 L14.8 22.6 L10.5 19.2 L16 19Z" fill="${S}" stroke="${T}" stroke-width="1.3" stroke-linejoin="round"/>
    <circle cx="86" cy="14" r="1.6" fill="${T}"/><circle cx="34" cy="38" r="1.2" fill="${T}"/><circle cx="90" cy="40" r="1.2" fill="${T}"/>
  </svg>`,
  gems: `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${(() => {
      const shape = (k, x, y) => {
        const a = `stroke="${T}" stroke-width="1.6" stroke-linejoin="round"`;
        if (k === 'c') return `<circle cx="${x}" cy="${y}" r="10" fill="${S}" ${a}/>`;
        if (k === 'd') return `<path d="M${x} ${y-12} L${x+10} ${y} L${x} ${y+12} L${x-10} ${y}Z" fill="${T}" ${a}/>`;
        if (k === 't') return `<path d="M${x} ${y-11} L${x+11} ${y+9} H${x-11}Z" fill="${D}" ${a}/>`;
        if (k === 'r') return `<path d="M${x} ${y-12} Q${x+11} ${y+1} ${x+8} ${y+6} Q${x} ${y+15} ${x-8} ${y+6} Q${x-11} ${y+1} ${x} ${y-12}Z" fill="#f7f4ec" ${a}/>`;
        return `<path d="M${x} ${y-11} L${x+3} ${y-3.5} L${x+11} ${y-3.2} L${x+5} ${y+2} L${x+7} ${y+10} L${x} ${y+5.5} L${x-7} ${y+10} L${x-5} ${y+2} L${x-11} ${y-3.2} L${x-3} ${y-3.5}Z" fill="${S}" ${a}/>`;
      };
      const g = ['c','d','t', 'r','c','s', 'c','t','r'];
      return g.map((k, i) => shape(k, 22 + (i % 3) * 28, 20 + Math.floor(i / 3) * 28)).join('');
    })()}
    <path d="M14 34 H86 M14 62 H86 M36 8 V88 M64 8 V88" stroke="${T}" stroke-width=".8" opacity=".35"/>
    <path d="M58 92 Q64 98 72 92 M70 90 l2 2 l-2.5 1.5" fill="none" stroke="${T}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  merge: `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${[[10,10,S,'2'],[52,10,S,'4'],[10,52,D,'8'],[52,52,M,'16']].map(([x,y,f,n]) =>
      `<rect x="${x}" y="${y}" width="38" height="38" rx="7" fill="${f === D ? B : f}" stroke="${T}" stroke-width="1.6"/>` +
      (f === D ? `<rect x="${x}" y="${y}" width="38" height="38" rx="7" fill="${D}"/>` : '') +
      `<text x="${x+19}" y="${y+27}" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-weight="700" font-size="${n.length > 1 ? 20 : 24}" fill="${T}" ${f === D ? `stroke="${B}" stroke-width="5" paint-order="stroke"` : ''}>${n}</text>`).join('')}
    <path d="M44 71 H50 M46 68 l3 3 l-3 3" fill="none" stroke="${T}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M90 50 l3 -3 M92 56 h4 M90 62 l3 3" stroke="${T}" stroke-width="1.3" stroke-linecap="round"/>
  </svg>`,
  rocks: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M60 14 L76 10 L88 20 L86 36 L72 42 L58 34 L54 22Z" fill="${S}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="68" cy="22" r="4" fill="none" stroke="${T}" stroke-width="1.3"/><circle cx="78" cy="32" r="2.6" fill="${D}" stroke="${T}" stroke-width="1.2"/>
    <path d="M12 46 L22 40 L32 46 L32 58 L22 62 L12 56Z" fill="${S}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="21" cy="51" r="2.6" fill="none" stroke="${T}" stroke-width="1.2"/>
    ${[[50,52],[56,44],[62,36]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${T}"/>`).join('')}
    <g transform="rotate(35 42 72)" stroke="${T}" stroke-width="1.6" stroke-linejoin="round">
      <path d="M42 56 Q50 64 50 76 H34 Q34 64 42 56Z" fill="${M}"/>
      <circle cx="42" cy="67" r="3" fill="#f7f4ec"/>
      <path d="M34 72 L28 82 H35 M50 72 L56 82 H49" fill="${S}"/>
      <path d="M38 77 L42 88 L46 77" fill="#f7f4ec"/>
    </g>
    <circle cx="14" cy="18" r="1.4" fill="${T}"/><circle cx="34" cy="26" r="1" fill="${T}"/><circle cx="88" cy="64" r="1.4" fill="${T}"/><circle cx="76" cy="88" r="1" fill="${T}"/>
  </svg>`,
  pods: `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${(() => {
      const O = '#e08b4f', C = '#f7f4ec';
      const mark = (k, x, y) => ({
        ring: `<circle cx="${x}" cy="${y}" r="3.4" fill="none" stroke="${T}" stroke-width="1.5"/>`,
        tri: `<path d="M${x} ${y-3.8} L${x+3.6} ${y+2.6} H${x-3.6}Z" fill="${C}"/>`,
        sq: `<rect x="${x-3}" y="${y-3}" width="6" height="6" fill="${C}"/>`,
        plus: `<path d="M${x-3.5} ${y} H${x+3.5} M${x} ${y-3.5} V${y+3.5}" stroke="${T}" stroke-width="1.6" stroke-linecap="round"/>`,
        dia: `<path d="M${x} ${y-4} L${x+3.4} ${y} L${x} ${y+4} L${x-3.4} ${y}Z" fill="${B}" stroke="${T}" stroke-width="1.2"/>`,
        bars: `<path d="M${x-2.6} ${y-3} V${y+3} M${x} ${y-3} V${y+3} M${x+2.6} ${y-3} V${y+3}" stroke="${T}" stroke-width="1.3" stroke-linecap="round"/>`
      })[k];
      const pods = [[20,14,S,'ring'],[38,14,T,'tri'],[56,14,O,'sq'],[74,14,C,'plus'],[29,29.5,'dS','dia'],[47,29.5,O,'sq'],[65,29.5,'dC','bars'],[38,45,T,'tri'],[56,45,S,'ring']];
      return pods.map(([x, y, f, k]) => {
        const base = f === 'dS' ? S : f === 'dC' ? C : f;
        return `<circle cx="${x}" cy="${y}" r="8.2" fill="${base}" stroke="${T}" stroke-width="1.5"/>` +
          (f[0] === 'd' ? `<circle cx="${x}" cy="${y}" r="7.4" fill="${D}"/>` : '') +
          `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${f === T ? C : T}" stroke-width=".7" opacity=".45"/>` + mark(k, x, y);
      }).join('');
    })()}
    <path d="M50 74 L57 58" stroke="${T}" stroke-width="1.3" stroke-dasharray="2 3" stroke-linecap="round"/>
    <path d="M47 78 L50 66 L53 78Z" fill="${M}" stroke="${T}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M34 94 Q34 76 50 76 Q66 76 66 94Z" fill="${M}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="50" cy="87" r="3.4" fill="#f7f4ec" stroke="${T}" stroke-width="1.3"/>
    <path d="M8 94 H92" ${line}/>
  </svg>`,
  scan: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="12" y="10" width="76" height="5" rx="2.5" fill="none" stroke="${T}" stroke-width="1.3"/><rect x="12" y="10" width="46" height="5" rx="2.5" fill="${T}"/>
    ${(() => {
      const lit = [1, 3, 8];
      let o = '';
      for (let i = 0; i < 9; i++) {
        const x = 14 + (i % 3) * 25, y = 22 + Math.floor(i / 3) * 25, on = lit.includes(i);
        o += `<rect x="${x}" y="${y}" width="22" height="22" rx="3" fill="${on ? S : '#f7f4ec'}" stroke="${T}" stroke-width="1.5"/>`;
        if (on) o += `<rect x="${x+1.5}" y="${y+1.5}" width="19" height="19" rx="2" fill="${D}" opacity=".55"/>` +
          `<path d="M${x+7} ${y+15} Q${x+7} ${y+8} ${x+13} ${y+8}" fill="none" stroke="${T}" stroke-width="1.4" stroke-linecap="round"/>` +
          `<path d="M${x+6} ${y+16} L${x+12} ${y+10}" stroke="${T}" stroke-width="1.4" stroke-linecap="round"/><circle cx="${x+13}" cy="${y+9}" r="1.6" fill="#f7f4ec" stroke="${T}" stroke-width="1"/>` +
          `<path d="M${x+15} ${y+5.5} q2.5 1 3 3.5 M${x+16} ${y+3} q4 1.5 5 5.5" fill="none" stroke="${T}" stroke-width="1" stroke-linecap="round"/>`;
      }
      return o;
    })()}
    <path d="M8 59.5 H92" stroke="${T}" stroke-width="1.8" stroke-linecap="round"/><path d="M8 56 H92" stroke="${S}" stroke-width="3" opacity=".6"/>
    <rect x="37" y="70" width="26" height="26" rx="5" fill="none" stroke="${M}" stroke-width="2.4"/>
    <path d="M50 66 v4 M50 96 v4 M33 83 h4 M63 83 h4" stroke="${M}" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  putt: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M10 30 Q10 12 28 12 H72 Q90 12 90 30 V58 Q90 70 78 70 H54 V88 H22 Q10 88 10 76Z" fill="${S}" stroke="${T}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M17 30 Q17 19 28 19 H72 Q83 19 83 30 V58 Q83 63 78 63 H47 V81 H24 Q17 81 17 74Z" fill="none" stroke="${T}" stroke-width="1" stroke-dasharray="2 3" opacity=".6"/>
    <rect x="56" y="38" width="16" height="10" rx="2" fill="${D}" stroke="${T}" stroke-width="1.3"/>
    <ellipse cx="70" cy="30" rx="5" ry="3" fill="${T}"/>
    <path d="M70 30 V8" stroke="${T}" stroke-width="1.8" stroke-linecap="round"/><path d="M70 8 L80 11.5 L70 15Z" fill="${T}"/>
    <path d="M36 72 Q34 54 48 44 Q56 38 64 33" fill="none" stroke="${T}" stroke-width="1.3" stroke-dasharray="2 3.5" stroke-linecap="round"/>
    <circle cx="36" cy="74" r="5" fill="${M}" stroke="${T}" stroke-width="1.5"/>
  </svg>`,
  run: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M0 86 H100" ${line}/>
    ${[6,22,38,54,70,86].map(x => `<path d="M${x} 92 h8" stroke="${T}" stroke-width="1.3" stroke-linecap="round"/>`).join('')}
    <rect x="50" y="66" width="20" height="20" fill="${D}" stroke="${T}" stroke-width="1.6"/><path d="M50 66 L70 86 M70 66 L50 86" stroke="${T}" stroke-width="1.2"/>
    <path d="M14 70 Q34 30 62 44" fill="none" stroke="${T}" stroke-width="1.3" stroke-dasharray="2 3.5" stroke-linecap="round"/>
    <g transform="rotate(-8 36 40)" stroke="${T}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M32 52 l-6 6 M40 52 l5 7 M28 40 l-7 -4 M44 42 l7 -3" fill="none"/>
      <rect x="28" y="34" width="16" height="18" rx="3" fill="${M}"/>
      <rect x="29" y="20" width="14" height="12" rx="3" fill="${M}"/>
      <rect x="32" y="23" width="9" height="5" rx="2" fill="#f7f4ec"/>
      <path d="M36 20 v-4" fill="none"/><circle cx="36" cy="15" r="1.5" fill="${T}"/>
    </g>
    ${(() => { const cx = 78, cy = 22, R = 8; let d = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; d += `<rect x="${(cx + Math.cos(a)*R - 2).toFixed(1)}" y="${(cy + Math.sin(a)*R - 2).toFixed(1)}" width="4" height="4" fill="${S}" stroke="${T}" stroke-width="1" transform="rotate(${i*45} ${(cx + Math.cos(a)*R).toFixed(1)} ${(cy + Math.sin(a)*R).toFixed(1)})"/>`; }
      return d + `<circle cx="${cx}" cy="${cy}" r="7" fill="${S}" stroke="${T}" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="2.4" fill="${B}" stroke="${T}" stroke-width="1.2"/>`; })()}
  </svg>`,
  flap: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="64" y="0" width="18" height="30" fill="${D}" stroke="${T}" stroke-width="1.6"/>
    <rect x="61" y="28" width="24" height="8" fill="#f7f4ec" stroke="${T}" stroke-width="1.6"/>
    <path d="M64 36 L70 28 M70 36 L76 28 M76 36 L82 28" stroke="${T}" stroke-width="2"/>
    <rect x="64" y="72" width="18" height="28" fill="${D}" stroke="${T}" stroke-width="1.6"/>
    <rect x="61" y="64" width="24" height="8" fill="#f7f4ec" stroke="${T}" stroke-width="1.6"/>
    <path d="M64 72 L70 64 M70 72 L76 64 M76 72 L82 64" stroke="${T}" stroke-width="2"/>
    <path d="M8 64 Q18 58 26 54" fill="none" stroke="${T}" stroke-width="1.3" stroke-dasharray="2 3.5" stroke-linecap="round"/>
    <g transform="rotate(-10 40 50)" stroke="${T}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M30 44 V38 M50 44 V38" fill="none"/>
      <path d="M23 37 H37 M43 37 H57" stroke-width="2.6"/>
      <rect x="28" y="44" width="24" height="13" rx="5" fill="${M}"/>
      <circle cx="45" cy="50.5" r="3" fill="#f7f4ec"/>
      <rect x="36" y="57" width="8" height="5" rx="1" fill="#f7f4ec"/>
    </g>
    <rect x="88" y="44" width="8" height="12" rx="2" fill="${S}" stroke="${T}" stroke-width="1.4"/><path d="M92 47 l-2 3 h4 l-2 3" fill="none" stroke="${T}" stroke-width="1.2" stroke-linejoin="round"/>
  </svg>`,
  pipes: `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${(() => {
      const pipe = (d, c) => `<path d="${d}" fill="none" stroke="${T}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
      let o = '';
      for (let i = 0; i < 9; i++) o += `<rect x="${11 + (i % 3) * 26}" y="${11 + Math.floor(i / 3) * 26}" width="26" height="26" fill="none" stroke="${T}" stroke-width=".7" opacity=".35"/>`;
      o += pipe('M24 24 H50 V50 H70', S);
      o += pipe('M76 24 V37', '#f7f4ec') + pipe('M76 18 V24 H89', '#f7f4ec') + pipe('M11 63 H24 V76', '#f7f4ec') + pipe('M24 76 H37', '#f7f4ec');
      o += pipe('M63 76 H50 V89', M);
      return o;
    })()}
    <circle cx="24" cy="24" r="10" fill="${S}" stroke="${T}" stroke-width="1.6"/>
    <path d="M26 17 L20 25 H25 L22 31 L29 22 H24Z" fill="${T}"/>
    <rect x="68" y="43" width="16" height="14" rx="3" fill="#f7f4ec" stroke="${T}" stroke-width="1.5"/>
    <circle cx="73" cy="49" r="1.4" fill="${T}"/><circle cx="79" cy="49" r="1.4" fill="${T}"/>
    <path d="M76 43 V39" stroke="${T}" stroke-width="1.4" stroke-linecap="round"/><circle cx="76" cy="38" r="1.6" fill="${S}" stroke="${T}" stroke-width="1"/>
  </svg>`,
  lights: `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${(() => {
      const st = ['on','off','on', 'on','tap','off', 'off','on','on'];
      return st.map((k, i) => {
        const x = 12 + (i % 3) * 26, y = 12 + Math.floor(i / 3) * 26, cx = x + 11, cy = y + 11;
        const f = k === 'on' ? S : k === 'tap' ? M : '#f7f4ec';
        let o = `<rect x="${x}" y="${y}" width="22" height="22" rx="3" fill="${f}" stroke="${T}" stroke-width="1.5"/>`;
        o += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${k === 'off' ? 'none' : '#f7f4ec'}" stroke="${T}" stroke-width="1.3"/>`;
        if (k !== 'off') o += `<path d="M${cx} ${cy-8} v-1.5 M${cx} ${cy+8} v1.5 M${cx-8} ${cy} h-1.5 M${cx+8} ${cy} h1.5" stroke="${T}" stroke-width="1.2" stroke-linecap="round"/>`;
        return o;
      }).join('');
    })()}
  </svg>`,
  laser: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M22 78 H58 L58 30 H74" fill="none" stroke="#e08b4f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="6" y="70" width="16" height="16" rx="2" fill="${D}" stroke="${T}" stroke-width="1.6"/>
    <rect x="20" y="75" width="5" height="6" fill="${T}"/>
    <path d="M50 86 L66 70" stroke="${T}" stroke-width="7" stroke-linecap="round"/><path d="M50 86 L66 70" stroke="${M}" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 22 L66 38" stroke="${T}" stroke-width="5" stroke-linecap="round"/><path d="M50 22 L66 38" stroke="#f7f4ec" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M36 46 L41 52 L36 58 L31 52Z" fill="${S}" stroke="${T}" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="84" cy="30" r="10" fill="none" stroke="${T}" stroke-width="1.6"/>
    <circle cx="84" cy="30" r="5.5" fill="${S}" stroke="${T}" stroke-width="1.4"/>
    <circle cx="84" cy="30" r="2" fill="#e08b4f"/>
    <path d="M84 14 v3 M84 43 v3 M68 30 h0 M97 30 h3" stroke="${T}" stroke-width="1.3" stroke-linecap="round"/>
  </svg>`,
  orbit: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="44" cy="56" r="30" fill="none" stroke="${T}" stroke-width="1.3" stroke-dasharray="3 4"/>
    <circle cx="44" cy="56" r="15" fill="${S}" stroke="${T}" stroke-width="1.6"/>
    <path d="M44 41 A15 15 0 0 1 44 71 A9 15 0 0 0 44 41Z" fill="${D}"/>
    <circle cx="86" cy="16" r="8" fill="${S}" stroke="${T}" stroke-width="1.5"/>
    <circle cx="86" cy="16" r="13" fill="none" stroke="${T}" stroke-width="1" stroke-dasharray="2 3" opacity=".7"/>
    <path d="M70 34 L78 26" stroke="${T}" stroke-width="1.3" stroke-dasharray="2 3" stroke-linecap="round"/>
    <g transform="translate(65 35) rotate(45)" stroke="${T}" stroke-width="1.5" stroke-linejoin="round">
      <path d="M0 -9 Q5 -3 5 5 H-5 Q-5 -3 0 -9Z" fill="${M}"/>
      <circle cx="0" cy="-1" r="2" fill="#f7f4ec"/>
      <path d="M-5 3 L-8 8 H-4 M5 3 L8 8 H4" fill="${S}"/>
      <path d="M-2 5 L0 10 L2 5" fill="#f7f4ec"/>
    </g>
    <circle cx="12" cy="14" r="1.4" fill="${T}"/><circle cx="20" cy="92" r="1.2" fill="${T}"/><circle cx="92" cy="80" r="1.4" fill="${T}"/>
  </svg>`,
  climb: `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${[[10,86,'#f7f4ec',0],[54,64,S,0],[2,30,'#f7f4ec',1],[58,20,'#f7f4ec',0]].map(([x,y,f,cr]) =>
      `<rect x="${x}" y="${y}" width="30" height="7" fill="${f}" stroke="${T}" stroke-width="1.5" ${cr ? 'stroke-dasharray="3 2"' : ''}/>` +
      (f === S ? '' : `<rect x="${x+1}" y="${y+1}" width="28" height="5" fill="${D}" opacity=".5"/>`) +
      `<path d="M${x+7} ${y} l3 7 l3 -7 l3 7 l3 -7 l3 7" fill="none" stroke="${T}" stroke-width=".9"/>`).join('')}
    <path d="M60 64 l-3 0 M84 64 l3 0" stroke="${T}" stroke-width="1.2"/>
    <path d="M30 80 Q34 66 40 58" fill="none" stroke="${T}" stroke-width="1.3" stroke-dasharray="2 3.5" stroke-linecap="round"/>
    <g stroke="${T}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M38 56 l-3 5 M46 56 l3 5" fill="none"/>
      <rect x="35" y="42" width="14" height="14" rx="3" fill="${M}"/>
      <rect x="37" y="45" width="10" height="5" rx="2" fill="#f7f4ec"/>
      <path d="M42 42 v-4" fill="none"/><circle cx="42" cy="37" r="1.5" fill="${T}"/>
    </g>
    <path d="M78 42 l4 2.3 v4.6 l-4 2.3 l-4 -2.3 v-4.6Z" fill="${S}" stroke="${T}" stroke-width="1.3" stroke-linejoin="round"/><circle cx="78" cy="46.6" r="1.4" fill="#f7f4ec" stroke="${T}" stroke-width=".9"/>
    <g stroke="${T}" stroke-width="1.3"><path d="M14 14 H30" stroke-width="2" stroke-linecap="round"/><rect x="17" y="16" width="10" height="6" rx="2" fill="${S}"/></g>
  </svg>`,
  crate: `<svg viewBox="0 0 100 100" aria-hidden="true">
    ${[[6,6],[26,6],[46,6],[66,6],[6,26],[74,74],[54,74]].map(([x,y]) => `<rect x="${x}" y="${y}" width="20" height="20" fill="${S}" stroke="${T}" stroke-width="1.3"/><rect x="${x+1}" y="${y+1}" width="18" height="18" fill="${D}" opacity=".5"/>`).join('')}
    <circle cx="80" cy="46" r="10" fill="none" stroke="${T}" stroke-width="1.6" stroke-dasharray="3 3"/>
    <rect x="44" y="36" width="20" height="20" fill="#f7f4ec" stroke="${T}" stroke-width="1.6"/><path d="M44 36 L64 56 M64 36 L44 56" stroke="${T}" stroke-width="1.3"/><rect x="46.5" y="38.5" width="15" height="15" fill="none" stroke="${T}" stroke-width=".9"/>
    <path d="M68 46 h4 M70 43 l3 3 l-3 3" fill="none" stroke="${T}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
    <g stroke="${T}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M28 34 v-6" fill="none"/><circle cx="28" cy="26" r="2.2" fill="${S}"/>
      <rect x="18" y="34" width="20" height="18" rx="3" fill="${M}"/>
      <rect x="22" y="38" width="12" height="7" rx="1.5" fill="#f7f4ec"/>
      <circle cx="25.5" cy="41.5" r="1" fill="${T}" stroke="none"/><circle cx="30.5" cy="41.5" r="1" fill="${T}" stroke="none"/>
      <path d="M38 44 h6" fill="none"/>
      <rect x="16" y="52" width="24" height="7" rx="3.5" fill="#f7f4ec"/>
    </g>
    <circle cx="21" cy="55.5" r="1.2" fill="${T}"/><circle cx="28" cy="55.5" r="1.2" fill="${T}"/><circle cx="35" cy="55.5" r="1.2" fill="${T}"/>
    <path d="M4 62 H96" ${line} stroke-width="1" opacity=".4"/>
  </svg>`,
  racer: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M10 0 V100 M90 0 V100" ${line}/>
    ${[30,50,70].map(x => `<path d="M${x} 2 V100" stroke="${T}" stroke-width="1.4" stroke-dasharray="7 7" stroke-linecap="round" opacity=".7"/>`).join('')}
    ${(() => { const car = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${f}" stroke="${T}" stroke-width="1.5"/><rect x="${x+3}" y="${y+4}" width="${w-6}" height="${h*.22}" rx="1.5" fill="${f === M ? '#f7f4ec' : B}" stroke="${T}" stroke-width="1"/>`;
      return car(53, 8, 14, 20, '#f7f4ec') + car(13, 26, 14, 26, S) + car(33, 66, 14, 22, M) + `<path d="M40 70 V88" stroke="${T}" stroke-width="2"/>`; })()}
    ${[40,56].map(y => `<path d="M80 ${y} l-4 6 h5 l-3 6" fill="none" stroke="${T}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="79" cy="${y+6}" r="7" fill="${S}" opacity=".45"/>`).join('')}
  </svg>`,
  discs: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="12" y="18" width="76" height="64" rx="5" fill="#f7f4ec" stroke="${T}" stroke-width="1.8"/>
    <path d="M18 82 L12 94 H26 L24 82 M82 82 L88 94 H74 L76 82" fill="${S}" stroke="${T}" stroke-width="1.5" stroke-linejoin="round"/>
    ${(() => {
      const g = ['.....','.....','...m.','..mo.','.mom.','momoo'];
      let o = '';
      g.forEach((row, r) => [...row].forEach((c, k) => {
        const x = 22 + k * 14, y = 27 + r * 10;
        o += c === 'm' ? `<circle cx="${x}" cy="${y}" r="4.6" fill="${M}" stroke="${T}" stroke-width="1.3"/>`
          : c === 'o' ? `<circle cx="${x}" cy="${y}" r="4.6" fill="${S}" stroke="${T}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="3.6" fill="${D}"/>`
          : `<circle cx="${x}" cy="${y}" r="4.6" fill="${B}" stroke="${T}" stroke-width="1" opacity=".8"/>`;
      }));
      return o;
    })()}
    <path d="M22 77 L64 47" stroke="${T}" stroke-width="2" stroke-linecap="round"/>
    <circle cx="78" cy="8" r="4.6" fill="${M}" stroke="${T}" stroke-width="1.3"/><path d="M78 14 v3" stroke="${T}" stroke-width="1.2" stroke-dasharray="1.5 2" stroke-linecap="round"/>
  </svg>`,
  tower: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="20" y="88" width="60" height="7" fill="#f7f4ec" stroke="${T}" stroke-width="1.5"/>
    <path d="M24 95 L30 88 M34 95 L40 88 M44 95 L50 88 M54 95 L60 88 M64 95 L70 88 M74 95 L80 88" stroke="${T}" stroke-width="1.6"/>
    ${[[28,74,44],[30,60,38],[33,46,32]].map(([x,y,w]) => `<rect x="${x}" y="${y}" width="${w}" height="14" fill="#f7f4ec" stroke="${T}" stroke-width="1.5"/>` +
      Array.from({length: Math.floor(w / 10)}, (_, i) => `<rect x="${x + 4 + i * 10}" y="${y + 4}" width="5" height="6" fill="${S}" stroke="${T}" stroke-width="1"/>`).join('')).join('')}
    <path d="M60 2 V20" stroke="${T}" stroke-width="1.5"/><path d="M40 2 H86" stroke="${T}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M60 20 L54 24 M60 20 L66 24" stroke="${T}" stroke-width="1.3"/>
    <rect x="48" y="24" width="26" height="12" fill="${M}" stroke="${T}" stroke-width="1.6"/>
    <path d="M44 30 h-3 M78 30 h3" stroke="${T}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M12 30 Q12 24 18 24 Q20 19 26 21 Q31 21 30 27 Q34 28 33 32 H12Z" fill="#f7f4ec" stroke="${T}" stroke-width="1.3" stroke-linejoin="round"/>
  </svg>`,
  pinball: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M14 96 V34 Q14 6 46 6 H54 Q86 6 86 34 V96" ${line}/>
    <path d="M76 96 V36 Q76 18 60 14" ${line}/>
    <path d="M81 90 V76" stroke="${T}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="36" cy="34" r="8" fill="${S}" stroke="${T}" stroke-width="1.6"/><circle cx="36" cy="34" r="3" fill="${T}"/>
    <circle cx="58" cy="30" r="7" fill="${D}" stroke="${T}" stroke-width="1.6"/>
    <circle cx="50" cy="50" r="7" fill="${S}" stroke="${T}" stroke-width="1.6"/>
    <path d="M14 70 L30 80 M76 70 L60 80" ${line}/>
    <path d="M30 80 L44 87 Q46 89 43.5 89.5 L29 84 Q27 81.5 30 80Z" fill="${M}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M60 80 L46.5 87 Q44.5 89 47 89.5 L61 84 Q63 81.5 60 80Z" fill="${M}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="58" cy="66" r="4.2" fill="${T}"/>
    <path d="M66 58 Q64 62 61 63.5" fill="none" stroke="${T}" stroke-width="1.3" stroke-dasharray="2 3" stroke-linecap="round"/>
    <path d="M22 50 L22 60 L28 64" ${line}/>
  </svg>`,
  paper: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M0 88 H100" ${line}/>
    <path d="M4 70 L22 52 L40 70 V88 H4Z" fill="${D}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
    <rect x="17" y="72" width="10" height="16" fill="${B}" stroke="${T}" stroke-width="1.4"/>
    <path d="M2 50 Q18 22 42 34" fill="none" stroke="${T}" stroke-width="1.4" stroke-dasharray="2 4" stroke-linecap="round"/>
    <g transform="rotate(-28 52 32)"><rect x="40" y="26" width="24" height="11" rx="5.5" fill="#f7f4ec" stroke="${T}" stroke-width="1.6"/><path d="M47 26 V37 M57 26 V37" stroke="${T}" stroke-width="1.4"/></g>
    <path d="M44 20 L41 15 M52 17 L52 11 M60 20 L64 15" ${line} stroke-width="1.3"/>
    <path d="M80 88 V62" stroke="${T}" stroke-width="3" stroke-linecap="round"/>
    <path d="M66 50 Q66 42 74 42 H88 Q95 42 95 50 V62 H66Z" fill="${S}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M66 50 Q66 46 70 46 Q74 46 74 50 V62" ${line} stroke-width="1.3"/>
    <path d="M91 58 V34 L80 38 L91 42" fill="${S}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
  </svg>`
};
const doodles = [
  {x:'2%', y:'14%', w:'46px', svg:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" ${line}/><circle cx="20" cy="20" r="10" fill="${D}" stroke="${T}" stroke-width="1.6"/></svg>`},
  {x:'84%', y:'10%', w:'44px', svg:`<svg viewBox="0 0 40 50"><rect x="6" y="30" width="28" height="12" rx="3" ${line}/><path d="M20 30 V12" ${line}/><circle cx="20" cy="9" r="6" fill="${T}"/></svg>`},
  {x:'86%', y:'60%', w:'40px', svg:`<svg viewBox="0 0 40 40"><path d="M20 4 L24 15 L36 15 L26 22 L30 34 L20 27 L10 34 L14 22 L4 15 L16 15Z" ${line}/></svg>`},
  {x:'1%', y:'64%', w:'48px', svg:`<svg viewBox="0 0 48 32"><rect x="2" y="4" width="44" height="24" rx="12" ${line}/><path d="M12 12 V20 M8 16 H16" ${line}/><circle cx="33" cy="13" r="3" fill="${M}" stroke="${T}" stroke-width="1.4"/><circle cx="38" cy="19" r="3" fill="${T}"/></svg>`}
];
art.cube = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 90 H92" fill="none" stroke="${T}" stroke-width=".9" stroke-linecap="round"/>${iso(.9)}</svg>`;
return {art, iso, doodles, colors: {T, M, S, B, D}};
})();
