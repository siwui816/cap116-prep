/* 我的加油卡：名字和照片只存在這台裝置（localStorage），不會上傳到網站。 */
(function () {
  const KEY = 'cap116-cheer';
  const MAXP = 20;
  const DEFQ = '丁潤浩 張員瑛';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const put = c => { try { localStorage.setItem(KEY, JSON.stringify(c)); return true; } catch (e) { return false; } };

  /* 原創插圖：比愛心的手，愛心往外飛 */
  const hand = cls => `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true">
    <g class="flyhearts">
      <path class="h1" d="M60 30c-4-8-16-6-16 3 0 7 9 12 16 18 7-6 16-11 16-18 0-9-12-11-16-3z" style="fill:var(--red)"/>
      <path class="h2" d="M88 14c-2-4-8-3-8 1.5 0 3.5 4.5 6 8 9 3.5-3 8-5.5 8-9 0-4.5-6-5.5-8-1.5z" style="fill:var(--red)"/>
      <path class="h3" d="M30 12c-2-4-8-3-8 1.5 0 3.5 4.5 6 8 9 3.5-3 8-5.5 8-9 0-4.5-6-5.5-8-1.5z" style="fill:var(--red)"/>
    </g>
    <g style="stroke:var(--ink);stroke-width:3;stroke-linejoin:round;stroke-linecap:round">
      <rect x="38" y="74" width="44" height="38" rx="14" style="fill:var(--yellowsoft)"/>
      <path d="M44 84h30M44 94h30M44 104h28" style="fill:none;stroke-width:2"/>
      <path d="M50 76 L58 52 q3-6 8-3 l-4 27" style="fill:var(--yellowsoft)"/>
      <path d="M72 76 L62 56 q-2-6 3-7 q4 0 6 5 l8 22" style="fill:var(--yellowsoft)"/>
    </g>
  </svg>`;

  const photos = c => (c.photos || []).filter(Boolean);
  /* 每次隨機挑 n 張，盡量不跟上一次一樣 */
  let last = [];
  const pick = (c, n) => {
    const all = photos(c); if (all.length <= n) return all;
    let pool = all.filter(p => !last.includes(p)); if (pool.length < n) pool = all.slice();
    const out = [];
    while (out.length < n) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    last = out; return out;
  };
  const title = c => `${esc((c.name || '').trim() || '同學')}加油`;

  /* 科目頁上方的加油橫幅 */
  function banner() {
    const c = get();
    if (c.off) return '';
    const ps = pick(c, 2);
    if (!ps.length && !(c.name || '').trim()) {
      return `<a class="cheer cheer-empty noprint" href="#home-cheer">${hand('cheerhand sm')}<span><b>做一張自己的加油卡</b><span class="small mute">放上喜歡的照片和名字，每次打開科目都幫你打氣</span></span></a>`;
    }
    return `<div class="cheer noprint">
      ${ps.length ? `<div class="cheerpics n${ps.length}">${ps.map(p => `<img src="${p}" alt="">`).join('')}</div>` : ''}
      <div class="cheertext"><b>${title(c)}！</b><span class="small">今天也一起往前一步</span></div>
      ${hand('cheerhand')}
    </div>`;
  }

  /* 交卷或完成寫作後跳出的加油卡 */
  function pop(line) {
    const c = get();
    if (c.off) return;
    const ps = pick(c, 2);
    const el = document.createElement('div');
    el.className = 'modal cheerpop';
    el.innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-label="加油卡">
      <div class="popstage">
        ${ps.length ? `<div class="cheerpics big n${ps.length}">${ps.map(p => `<img src="${p}" alt="">`).join('')}</div>` : ''}
        <div class="popwords"><b>${title(c)}</b><span>繼續努力！</span></div>
        ${hand('cheerhand pophand')}
        <div class="burst" aria-hidden="true">${Array.from({length: 12}, (_, i) => `<i style="--a:${i * 30}deg;--d:${(i % 3) * 0.12}s">♥</i>`).join('')}</div>
      </div>
      ${line ? `<p class="popline">${line}</p>` : ''}
      ${!ps.length ? `<p class="small mute">想換成自己喜歡的照片？到<a href="#home-cheer">首頁的「我的加油卡」</a>上傳。</p>` : ''}
      <div class="row" style="justify-content:flex-end"><button class="popclose">收到，繼續衝！</button></div>
    </div>`;
    const close = () => el.remove();
    el.addEventListener('click', e => { if (e.target === el || e.target.closest('.popclose') || e.target.closest('a')) close(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
    document.body.appendChild(el);
    el.querySelector('.popclose').focus();
  }

  /* 把照片縮成最長邊 560px，才放得進瀏覽器的儲存空間 */
  const shrink = file => new Promise((ok, bad) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 560 / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(img.src);
      ok(cv.toDataURL('image/jpeg', 0.78));
    };
    img.onerror = bad;
    img.src = URL.createObjectURL(file);
  });

  /* 首頁的設定區 */
  function settings() {
    const c = get();
    const ps = photos(c);
    const q = c.q || DEFQ;
    return `<section class="band cheerset noprint" id="cheerset"><div class="wrap grid2">
      <div>
        <h2>我的加油卡</h2>
        <p>寫上自己的名字，再放進喜歡的照片（最多 ${MAXP} 張）。打開每一科、交卷、寫完作文時，都會隨機換一組照片幫你加油。</p>
        <p class="small mute">名字和照片只存在這台手機或電腦的瀏覽器裡，不會上傳到網站，別人看不到。換一台裝置要重新設定。</p>
        <label class="small" for="cheerName">我的名字</label>
        <input id="cheerName" class="cheerin" maxlength="12" placeholder="例如：Siena" value="${esc(c.name || '')}">

        <h3 style="margin:16px 0 6px">去找照片</h3>
        <p class="small mute" style="margin:0 0 8px">① 按「去找照片」開新分頁 → ② 把喜歡的照片存到手機或電腦 → ③ 回來按「放照片」一次選好幾張。</p>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <input id="cheerQ" class="cheerin" style="margin:0;flex:1;min-width:160px" maxlength="40" value="${esc(q)}" aria-label="要找的照片關鍵字">
          <a class="btn" id="cheerFind" target="_blank" rel="noopener noreferrer" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q)}">去找照片</a>
        </div>

        <div class="row" style="justify-content:space-between;margin:18px 0 8px"><h3 style="margin:0">我的照片</h3><span class="small mute">${ps.length} / ${MAXP} 張</span></div>
        <div class="cheergrid">
          ${ps.map((p, i) => `<div class="thumb"><img src="${p}" alt="照片 ${i + 1}"><button class="x" data-del="${i}" aria-label="移除照片 ${i + 1}">×</button></div>`).join('')}
          ${ps.length < MAXP ? `<label class="addpic"><input type="file" accept="image/*" multiple id="cheerAdd" hidden><span>＋ 放照片<br><small>可一次選多張</small></span></label>` : ''}
        </div>
        ${ps.length ? `<button class="ghost small" id="cheerClear" style="margin-top:10px">全部移除</button>` : ''}
        <label class="row small" style="min-height:40px;margin-top:8px"><input type="checkbox" id="cheerOff" ${c.off ? 'checked' : ''} style="width:20px;height:20px"> 先不要顯示加油卡</label>
        <p class="small mute" id="cheerMsg" role="status"></p>
      </div>
      <div class="cheerprev"><div class="small mute" style="margin-bottom:8px">預覽（每次會換照片）</div><div id="cheerPrev">${banner() || '<p class="mute">（加油卡已關閉）</p>'}</div>
        <div class="row" style="gap:8px;margin-top:12px"><button class="ghost" id="cheerShuffle">換一組看看</button><button class="ghost" id="cheerTry">試看看交卷後的樣子</button></div></div>
    </div></section>`;
  }

  function bind(root, rerender) {
    const msg = t => { const m = root.querySelector('#cheerMsg'); if (m) m.textContent = t; };
    const refresh = () => { const p = root.querySelector('#cheerPrev'); if (p) p.innerHTML = banner() || '<p class="mute">（加油卡已關閉）</p>'; };
    const name = root.querySelector('#cheerName');
    if (!name) return;
    name.addEventListener('input', () => { const c = get(); c.name = name.value; put(c); refresh(); });
    const qi = root.querySelector('#cheerQ'), fa = root.querySelector('#cheerFind');
    qi.addEventListener('input', () => { const c = get(); c.q = qi.value; put(c); fa.href = 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(qi.value.trim() || DEFQ); });
    root.querySelector('#cheerOff').onchange = e => { const c = get(); c.off = e.target.checked; put(c); refresh(); };
    root.querySelector('#cheerShuffle').onclick = refresh;
    root.querySelector('#cheerTry').onclick = () => pop('這是預覽：交卷或完成作文後就會看到這張卡。');
    const add = root.querySelector('#cheerAdd');
    if (add) add.onchange = async () => {
      const files = [...(add.files || [])]; if (!files.length) return;
      const c = get(); c.photos = photos(c);
      const room = MAXP - c.photos.length;
      let ok = 0, bad = 0, full = false;
      for (const f of files.slice(0, room)) {
        msg(`處理照片中…（${ok + bad + 1} / ${Math.min(files.length, room)}）`);
        try {
          const url = await shrink(f);
          c.photos.push(url);
          if (!put(c)) { c.photos.pop(); full = true; break; }
          ok++;
        } catch (e) { bad++; }
      }
      rerender();
      const notes = [`放進 ${ok} 張照片。`];
      if (files.length > room) notes.push(`最多 ${MAXP} 張，多選的 ${files.length - room} 張沒有放進去。`);
      if (full) notes.push('瀏覽器的空間滿了，先移除幾張再放。');
      if (bad) notes.push(`${bad} 個檔案打不開，請用 JPG 或 PNG。`);
      const m = document.getElementById('cheerMsg'); if (m) m.textContent = notes.join('');
    };
    root.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const c = get(); c.photos = photos(c); c.photos.splice(+b.dataset.del, 1); put(c); rerender();
    });
    const clr = root.querySelector('#cheerClear');
    if (clr) clr.onclick = () => { if (confirmClear()) { const c = get(); c.photos = []; put(c); rerender(); } };
  }
  const confirmClear = () => { try { return window.confirm('確定要移除全部照片嗎？'); } catch (e) { return true; } };

  window.CHEER = {banner, pop, settings, bind};
})();
