/* 原創加油角色：阿澄（薄荷色頭髮、藍色舞台外套）和莓莓（粉紫雙丸子頭、紫色洋裝）。
   全部是自己畫的 SVG，不參考任何真實藝人。 */
(function () {
  const INK = '#2b2b33', SKIN = '#ffe2cf', BLUSH = '#ff9fb0';
  const line = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const heart = (x, y, s, fill = '#ff5d7a', cls = '') =>
    `<path class="${cls}" transform="translate(${x} ${y}) scale(${s})" d="M0 6C-3-2-14-1-14 7c0 7 8 11 14 17 6-6 14-10 14-17 0-8-11-9-14-1z" fill="${fill}" stroke="${INK}" stroke-width="${2 / s}"/>`;

  function face(cx, girl) {
    return `
      <circle cx="${cx}" cy="96" r="44" fill="${SKIN}" ${line}/>
      <ellipse cx="${cx - 15}" cy="101" rx="6" ry="8" fill="${INK}"/><ellipse cx="${cx + 15}" cy="101" rx="6" ry="8" fill="${INK}"/>
      <circle cx="${cx - 13}" cy="97.5" r="2.4" fill="#fff"/><circle cx="${cx + 17}" cy="97.5" r="2.4" fill="#fff"/>
      <ellipse cx="${cx - 27}" cy="113" rx="7.5" ry="4.5" fill="${BLUSH}" opacity=".75"/><ellipse cx="${cx + 27}" cy="113" rx="7.5" ry="4.5" fill="${BLUSH}" opacity=".75"/>
      ${girl
        ? `<path d="M${cx - 7} 115 Q${cx} 125 ${cx + 7} 115 Z" fill="#ff7a8f" ${line} stroke-width="2.4"/>`
        : `<path d="M${cx - 7} 115 Q${cx} 122 ${cx + 7} 115" fill="none" ${line}/>`}`;
  }

  /* 手臂：dir = -1 往左舉、1 往右舉 */
  function arm(cx, dir, pose, color) {
    const sx = cx + dir * 28, X = d => cx + dir * d;
    const stroke = `fill="none" stroke="${color}" stroke-width="15" stroke-linecap="round"`;
    const out = `stroke="${INK}" stroke-width="20" stroke-linecap="round" fill="none"`;
    if (pose === 'heart') {
      const p = `M${sx} 150 Q${X(54)} 146 ${X(52)} 122`;
      return `<path d="${p}" ${out}/><path d="${p}" ${stroke}/>
        <circle cx="${X(52)}" cy="117" r="9" fill="${SKIN}" ${line}/>
        <path d="M${X(47)} 110 L${X(55)} 104 M${X(52)} 111 L${X(59)} 107" ${line} stroke-width="2.4"/>
        ${heart(X(56), 82, .8, '#ff5d7a', 'mfly')}`;
    }
    if (pose === 'stick') {
      const p = `M${sx} 150 Q${X(54)} 128 ${X(48)} 96`;
      return `<path d="${p}" ${out}/><path d="${p}" ${stroke}/>
        <line x1="${X(48)}" y1="92" x2="${X(56)}" y2="46" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        <line x1="${X(48)}" y1="92" x2="${X(56)}" y2="46" stroke="#e9e9f2" stroke-width="4" stroke-linecap="round"/>
        <circle class="mglow" cx="${X(57)}" cy="38" r="17" fill="#fff4a3" opacity=".55"/>
        <path transform="translate(${X(57)} 38)" d="M0-13 L4-4 13-4 6 2 9 12 0 6-9 12-6 2-13-4-4-4Z" fill="#ffd24d" ${line} stroke-width="2.2"/>
        <circle cx="${X(48)}" cy="94" r="9" fill="${SKIN}" ${line}/>`;
    }
    /* fist：握拳往上衝 */
    const p = `M${sx} 150 Q${X(60)} 134 ${X(56)} 104`;
    return `<path d="${p}" ${out}/><path d="${p}" ${stroke}/>
      <rect x="${X(56) - 11}" y="88" width="22" height="20" rx="8" fill="${SKIN}" ${line}/>
      <path d="M${X(56) - 6} 94 h12 M${X(56) - 6} 100 h12" ${line} stroke-width="2"/>
      <path d="M${X(72)} 82 l8 -6 M${X(74)} 96 l10 0 M${X(66)} 72 l4 -9" ${line} stroke-width="2.6"/>`;
  }

  function boy(cx, pose) {
    const jacket = '#5b8def';
    return `<g class="mbob">
      <rect x="${cx - 20}" y="198" width="16" height="26" rx="6" fill="#33406b" ${line}/><rect x="${cx + 4}" y="198" width="16" height="26" rx="6" fill="#33406b" ${line}/>
      <path d="M${cx - 24} 226 h22 M${cx + 2} 226 h22" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <path d="M${cx - 32} 140 Q${cx - 38} 176 ${cx - 35} 204 L${cx + 35} 204 Q${cx + 38} 176 ${cx + 32} 140 Q${cx} 128 ${cx - 32} 140Z" fill="${jacket}" ${line}/>
      <path d="M${cx - 12} 136 L${cx} 158 L${cx + 12} 136" fill="#fff" ${line}/>
      <circle cx="${cx - 20}" cy="170" r="2.5" fill="#fff"/><circle cx="${cx + 22}" cy="182" r="2.5" fill="#fff"/><circle cx="${cx - 14}" cy="192" r="2" fill="#fff"/>
      <path d="M${cx - 28} 150 Q${cx - 44} 170 ${cx - 40} 188" stroke="${INK}" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M${cx - 28} 150 Q${cx - 44} 170 ${cx - 40} 188" stroke="${jacket}" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="${cx - 40}" cy="192" r="9" fill="${SKIN}" ${line}/>
      ${face(cx, false)}
      <path d="M${cx - 48} 100 Q${cx - 52} 44 ${cx} 44 Q${cx + 52} 44 ${cx + 48} 100 L${cx + 42} 84 L${cx + 30} 74 L${cx + 20} 86 L${cx + 6} 70 L${cx - 8} 86 L${cx - 22} 70 L${cx - 34} 84 L${cx - 44} 80Z" fill="#7fd8c4" ${line}/>
      <path d="M${cx - 2} 46 q6 -14 16 -10 q-8 4 -10 12" fill="#7fd8c4" ${line} stroke-width="2.4"/>
      <path transform="translate(${cx + 30} 58)" d="M0-7 L2-2 7-2 3 1 5 7 0 4-5 7-3 1-7-2-2-2Z" fill="#ffd24d" ${line} stroke-width="1.6"/>
      ${arm(cx, 1, pose, jacket)}
    </g>`;
  }

  function girl(cx, pose) {
    const dress = '#c9a7ff', hair = '#ff9ec4';
    return `<g class="mbob d2">
      <path d="M${cx - 50} 92 Q${cx - 58} 150 ${cx - 42} 158 L${cx + 42} 158 Q${cx + 58} 150 ${cx + 50} 92Z" fill="${hair}" ${line}/>
      <rect x="${cx - 16}" y="200" width="12" height="22" rx="5" fill="${SKIN}" ${line}/><rect x="${cx + 4}" y="200" width="12" height="22" rx="5" fill="${SKIN}" ${line}/>
      <path d="M${cx - 21} 225 h18 M${cx + 3} 225 h18" stroke="#ff6f91" stroke-width="8" stroke-linecap="round"/>
      <path d="M${cx - 26} 140 Q${cx - 30} 160 ${cx - 46} 206 L${cx + 46} 206 Q${cx + 30} 160 ${cx + 26} 140 Q${cx} 130 ${cx - 26} 140Z" fill="${dress}" ${line}/>
      <path d="M${cx - 40} 194 Q${cx} 202 ${cx + 40} 194" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>
      ${heart(cx, 150, .45, '#ff5d7a')}
      <path d="M${cx + 26} 150 Q${cx + 42} 170 ${cx + 38} 188" stroke="${INK}" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M${cx + 26} 150 Q${cx + 42} 170 ${cx + 38} 188" stroke="${dress}" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="${cx + 38}" cy="192" r="9" fill="${SKIN}" ${line}/>
      <circle cx="${cx - 40}" cy="52" r="17" fill="${hair}" ${line}/><circle cx="${cx + 40}" cy="52" r="17" fill="${hair}" ${line}/>
      ${face(cx, true)}
      <path d="M${cx - 50} 106 Q${cx - 54} 42 ${cx} 44 Q${cx + 54} 42 ${cx + 50} 106 L${cx + 43} 104 Q${cx + 42} 80 ${cx + 30} 76 Q${cx + 16} 86 ${cx} 72 Q${cx - 16} 86 ${cx - 30} 76 Q${cx - 42} 80 ${cx - 43} 104Z" fill="${hair}" ${line}/>
      ${heart(cx - 24, 50, .42, '#fff')}
      ${arm(cx, -1, pose, dress)}
    </g>`;
  }

  const POSES = ['heart', 'stick', 'fist'];
  /* 兩個角色並排；pose 不給就隨機 */
  function duo(cls = '', pose) {
    const pb = pose || POSES[Math.floor(Math.random() * POSES.length)];
    const pg = pose || POSES[Math.floor(Math.random() * POSES.length)];
    return `<svg class="mascots ${cls}" viewBox="-10 10 340 225" role="img" aria-label="加油角色阿澄和莓莓">
      ${heart(160, 40, .7, '#ff5d7a', 'mfly')}${heart(140, 70, .45, '#ffd24d', 'mfly f2')}${heart(182, 66, .5, '#7fd8c4', 'mfly f3')}
      ${boy(90, pb)}${girl(232, pg)}
    </svg>`;
  }

  window.MASCOTS = {duo, POSES, names: ['阿澄', '莓莓']};
})();
