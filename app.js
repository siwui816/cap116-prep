{
const SUB = window.SUBJECTS || {};
const ORDER = ['chinese','english','math','social','science'];
const NAMES = {chinese:'國文',english:'英語',math:'數學',social:'社會',science:'自然'};
const KEY = 'cap116-v1';
const L = 'ABCD';
const app = document.getElementById('app');
let state = {};
let timerId = null;

const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- exams per subject ---------- */
const SETORDER = {'1':0, 'r14':1, '2':2};
function sets(id) {
  const s = SUB[id]; if (!s) return [];
  const base = {key:'1', title:'第一回', scope:'全範圍（第 1–6 冊）', questions:s.questions || [], passages:s.passages || {}, open:s.open || [], writing:s.writing};
  const extra = (window.SETS || []).filter(x => x.subject === id);
  return [base, ...extra].sort((a, b) => (SETORDER[a.key] ?? 9) - (SETORDER[b.key] ?? 9));
}
function exams(id) {
  const s = SUB[id]; if (!s) return [];
  const out = [];
  sets(id).forEach(set => {
    const k = set.key === '1' ? id : `${id}~${set.key}`;
    const common = {set, passages:set.passages || {}};
    if (id === 'english') {
      const qs = set.questions || [];
      out.push({...common, key:k === id ? 'english-r' : k + '-r', title:`${set.title}・閱讀`, minutes:s.minutes || 60, qs:qs.filter(q => q.part !== 'listening'), levels:s.levels?.reading || []});
      out.push({...common, key:k === id ? 'english-l' : k + '-l', title:`${set.title}・聽力`, minutes:s.listenMinutes || 25, qs:qs.filter(q => q.part === 'listening'), levels:s.levels?.listening || [], listening:true});
    } else out.push({...common, key:k, title:set.title, minutes:s.minutes, qs:set.questions || [], levels:s.levels || [], open:set.open || []});
  });
  return out;
}
const exState = k => (state[k] ||= {ans:{}, open:{}, oscore:{}, end:null, done:false, timed:true});

function grade(ex) {
  const st = exState(ex.key);
  let right = 0; const per = {};
  ex.qs.forEach((q, i) => {
    const t = q.topic || '其他'; per[t] ||= [0, 0]; per[t][1]++;
    if (st.ans[i] === q.answer) { right++; per[t][0]++; }
  });
  let value = right, unit = '題';
  if (ex.open && ex.open.length) {
    const os = ex.open.reduce((a, _, i) => a + (+st.oscore[i] || 0), 0);
    value = Math.round((right / ex.qs.length * 85 + os / (ex.open.length * 3) * 15) * 10) / 10;
    unit = '分';
  }
  const lv = (ex.levels || []).find(l => value >= l.min);
  return {right, total:ex.qs.length, value, unit, level:lv ? lv.label : '—', per};
}

/* ---------- home ---------- */
function home() {
  const target = new Date(2027, 4, 15);
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const days = Math.max(0, Math.round((target - now) / 864e5));
  const best = id => exams(id).map(ex => {
    const st = state[ex.key]; if (!st || !st.done) return '';
    const g = grade(ex); return `${ex.title} ${g.level}`;
  }).filter(Boolean).join('・') || '還沒考過';
  app.innerHTML = `
  <section class="band hero"><div class="wrap">
    <div>
      <h1>116 會考衝刺站</h1>
      <p class="lead">五科近五年考點一次看懂，重點整理用笑的記，再用一份份仿真模擬考練手感。限時作答、自動計分、每題都有詳解。</p>
      <div class="count"><b>${days}</b><span>天<br><span class="mute small">距 2027/5/15（預估，官方尚未公布）</span></span></div>
      <div class="subjects">${ORDER.map(id => `<a href="#${id}">${NAMES[id]}<small>${SUB[id] ? sets(id).length + ' 份試卷' : '準備中'}</small></a>`).join('')}</div>
    </div>
    <div class="card-art">${cardArt()}</div>
  </div></section>

  ${(window.SETS || []).some(x => x.key === 'r14') ? `<section class="band r14"><div class="wrap">
    <h2>第二次模擬考衝刺：第 1–4 冊練習卷</h2>
    <p>範圍七上到八下，五科都照會考題數與時間出題。考前每天一科，交卷後先看「只看錯題」。</p>
    <div class="subjects">${ORDER.filter(id => sets(id).some(x => x.key === 'r14')).map(id => `<a href="#${id}-r14">${NAMES[id]}<small>${exams(id).filter(e => e.set.key === 'r14').reduce((n, e) => n + e.qs.length, 0)} 題</small></a>`).join('')}</div>
  </div></section>` : ''}
  <section class="band"><div class="wrap grid2">
    <div>
      <h2>會考長這樣</h2>
      <p class="mute">以 115 年考程為參考，116 年正式考程以心測中心公告為準。</p>
      <div class="scroll"><table class="sched"><thead><tr><th>科目</th><th>時間</th><th>題型</th></tr></thead><tbody>
        <tr><td><b>社會</b></td><td>70 分</td><td>選擇 50–60 題</td></tr>
        <tr><td><b>數學</b></td><td>80 分</td><td>選擇 23–28 題＋非選 2 題</td></tr>
        <tr><td><b>國文</b></td><td>70 分</td><td>選擇 38–46 題</td></tr>
        <tr><td><b>寫作</b></td><td>50 分</td><td>作文 1 篇（一到六級分）</td></tr>
        <tr><td><b>自然</b></td><td>70 分</td><td>選擇 45–55 題</td></tr>
        <tr><td><b>英語</b></td><td>60＋25 分</td><td>閱讀 40–45 題、聽力 20–30 題（三選一）</td></tr>
      </tbody></table></div>
      <p class="small mute">成績分精熟 A、基礎 B、待加強 C，A 與 B 再細分 ++（前 25%）和 +（前 26–50%）。</p>
    </div>
    <div>
      <h2>近五年的命題方向</h2>
      ${[
        ['素養題當家','111 年起全面對應 108 課綱，題目大量包在生活情境裡，先讀懂情境才算得出答案。'],
        ['閱讀量一年比一年大','自然科約 8,000 字、英語文章變長；數學、自然也很吃閱讀理解。'],
        ['圖表題是主菜','115 年自然科約 7 成題目搭配圖表，社會科圖表題也超過一半。'],
        ['時事會入題','酸雨、國際議題、新科技常被包成題目情境，平常看新聞有加分。'],
        ['基本功仍然送分也失分','國文字音字形通過率只有約五成，英語時態判斷年年考。']
      ].map(([t, b]) => `<div class="trend"><b>${t}</b>${b}</div>`).join('')}
      <p class="small mute">整理自 115 年聯合報、TVBS、風傳媒等考後分析，各科細節在科目頁的「出題趨勢」。</p>
    </div>
  </div></section>

  ${window.CHEER ? CHEER.settings() : ''}
  <section class="band dark"><div class="wrap">
    <h2>選一科開始</h2>
    <div class="subjgrid">${ORDER.map(id => { const s = SUB[id]; return `<a class="subjcard" href="#${id}"><b>${NAMES[id]}</b><span class="mute">${s ? esc(s.format || '') : '題庫準備中'}</span><div class="best">我的成績：${best(id)}</div></a>`; }).join('')}</div>
  </div></section>
  <footer>所有模擬題皆為依近年會考風格原創，非歷屆原題。等級換算為約略估計，僅供練習參考。作答紀錄只存在這台裝置的瀏覽器裡。</footer>`;
  if (window.CHEER) CHEER.bind(app, () => { const y = scrollY; home(); scrollTo(0, y); });
}

function cardArt() {
  const fills = [1,3,0,2,2,0,1,3,0,2];
  let rows = '';
  for (let r = 0; r < 10; r++) {
    const y = 120 + r * 30;
    rows += `<text x="40" y="${y + 5}" font-size="14" fill="var(--red)" font-weight="700" text-anchor="end">${r + 1}</text>`;
    for (let c = 0; c < 4; c++) {
      const x = 70 + c * 44;
      rows += r < 8 && fills[r] === c
        ? `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="var(--pencil)"/>`
        : `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="none" stroke="var(--red)" stroke-width="1.6"/><text x="${x}" y="${y + 4}" font-size="11" fill="var(--red)" text-anchor="middle">${L[c]}</text>`;
    }
    const x2 = 290;
    rows += `<text x="${x2 - 22}" y="${y + 5}" font-size="14" fill="var(--red)" font-weight="700" text-anchor="end">${r + 11}</text>`;
    for (let c = 0; c < 4; c++) rows += `<ellipse cx="${x2 + c * 30}" cy="${y}" rx="11" ry="8" fill="none" stroke="var(--red)" stroke-width="1.4"/>`;
  }
  return `<svg viewBox="0 0 420 460" role="img" aria-label="會考答案卡，前八題已用鉛筆塗好">
    <path d="M14 10h360l32 32v408H14z" fill="var(--bg)" stroke="var(--red)" stroke-width="3"/>
    <rect x="14" y="10" width="392" height="62" fill="var(--red)"/>
    <text x="34" y="50" font-size="24" font-weight="900" fill="#fff">國中教育會考　答案卡</text>
    <text x="34" y="96" font-size="13" fill="var(--red)">請用 2B 鉛筆將答案塗滿，塗錯用橡皮擦擦乾淨</text>
    ${rows}
    <g transform="translate(250 330) rotate(-38)">
      <rect x="0" y="0" width="190" height="22" rx="3" fill="#f2c230"/>
      <rect x="0" y="0" width="190" height="7" fill="#f7d76a"/>
      <rect x="150" y="0" width="22" height="22" fill="#b9bcc2"/>
      <rect x="172" y="0" width="20" height="22" rx="4" fill="#e88a9a"/>
      <path d="M0 0 L-34 11 L0 22 Z" fill="#e9c9a0"/>
      <path d="M-24 7.7 L-34 11 L-24 14.3 Z" fill="#222"/>
    </g>
  </svg>`;
}

/* ---------- subject page ---------- */
function subject(id, view) {
  const s = SUB[id];
  if (!s) { app.innerHTML = `<section class="band"><div class="wrap"><h1>${NAMES[id]}</h1><p>這一科的題庫還在準備中。</p></div></section>`; return; }
  const tabs = [['', '出題趨勢'], ['notes', '重點整理'], ['exam', '模擬考'], ...(s.writing ? [['write', '寫作測驗']] : []), ['print', '紙本試卷']];
  app.innerHTML = `
  <section class="band shead"><div class="wrap">
    <h1>${esc(s.name)}</h1>
    <p class="mute">${esc(s.format || '')}${/分鐘/.test(s.format || '') ? '' : `・作答 ${s.minutes} 分鐘${s.listenMinutes ? `＋聽力 ${s.listenMinutes} 分鐘` : ''}`}</p>
    ${window.CHEER ? CHEER.banner() : ''}
    <nav class="tabs scroll">${tabs.map(([v, t]) => `<a href="#${id}${v ? '-' + v : ''}" class="${(view || '') === v ? 'on' : ''}">${t}</a>`).join('')}</nav>
  </div></section><div class="tabline"></div>
  <div id="view"></div>`;
  const box = document.getElementById('view');
  ({'': trends, notes, exam: examView, write: writing, print: paper})[view || ''](s, box);
}

function trends(s, box) {
  const max = Math.max(...(s.blueprint || []).map(b => b.count), 1);
  const lv = Array.isArray(s.levels) ? [['', s.levels]] : Object.entries(s.levels || {}).map(([k, v]) => [k === 'reading' ? '閱讀' : '聽力', v]);
  box.innerHTML = `<section class="band"><div class="wrap grid2">
    <div><h2>近五年怎麼考</h2>${(s.trends || []).map(t => `<div class="trend"><b>${t.title}</b>${t.body}</div>`).join('')}</div>
    <div>
      <h2>單元出題量</h2><p class="mute small">一份試卷中各單元大約幾題</p>
      <div class="bars">${(s.blueprint || []).map(b => `<div class="bar"><span>${b.topic}</span><span><i style="width:${b.count / max * 100}%"></i></span><span>${b.count}</span></div>`).join('')}</div>
      <h2 style="margin-top:32px">等級門檻</h2>
      ${lv.map(([n, arr]) => `${n ? `<p><b>${n}</b></p>` : ''}<div class="levels">${arr.map(l => `<span>${l.label} <em>≥ ${l.min}${s.id === 'math' ? ' 分' : ' 題'}</em></span>`).join('')}</div>`).join('')}
      <p class="small mute">${s.levelsNote || ''}</p>
      <p style="margin-top:24px"><a class="btn" href="#${s.id}-notes">看重點整理</a> <a class="btn ghost" href="#${s.id}-exam">直接模擬考</a></p>
    </div>
  </div></section>
  <section class="band" style="padding-top:0"><div class="wrap"><h3>資料來源</h3><ul class="small">${(s.sources || []).map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)}</a></li>`).join('')}</ul></div></section>`;
}

function notes(s, box) {
  box.innerHTML = `<section class="band"><div class="wrap">
    <div class="row noprint" style="margin-bottom:18px"><input id="nq" placeholder="搜尋單元，例如：二次函數" style="flex:1;min-width:200px"><button id="rand">隨機抽一張</button></div>
    <div class="notes" id="notes">${(s.notes || []).map((n, i) => `<article class="note" id="n${i}" data-k="${esc(n.topic + (n.points || []).join(''))}">
      <h3>${n.topic}</h3>
      ${n.hook ? `<p class="hook">${n.hook}</p>` : ''}
      ${n.fig ? `<figure class="nfig">${n.fig}${n.figcap ? `<figcaption>${n.figcap}</figcaption>` : ''}</figure>` : ''}
      <ul>${(n.points || []).map(p => `<li>${p}</li>`).join('')}</ul>
      ${n.mnemonic ? `<div class="mn"><small>口訣</small>${n.mnemonic}</div>` : ''}
      ${n.trap ? `<div class="trap"><small>會考陷阱</small>${n.trap}</div>` : ''}
      ${n.joke ? `<div class="joke"><small>老師碎碎念</small>${n.joke}</div>` : ''}
    </article>`).join('')}</div></div></section>`;
  const cards = [...box.querySelectorAll('.note')];
  box.querySelector('#nq').addEventListener('input', e => { const q = e.target.value.trim(); cards.forEach(c => c.hidden = q && !c.dataset.k.includes(q)); });
  box.querySelector('#rand').addEventListener('click', () => {
    const vis = cards.filter(c => !c.hidden); if (!vis.length) return;
    const c = vis[Math.floor(Math.random() * vis.length)];
    cards.forEach(x => x.classList.remove('flash')); c.classList.add('flash');
    c.scrollIntoView({behavior:'smooth', block:'start'});
  });
}

/* ---------- exam ---------- */
function examView(s, box) {
  const list = exams(s.id);
  const pick = state._pick?.[s.id] ?? 0;
  const ex = list[pick] || list[0];
  const st = exState(ex.key);
  const chooser = list.length > 1 ? `<div class="row noprint" style="margin-bottom:16px">${list.map((e, i) => `<button class="${i === pick ? '' : 'ghost'}" data-pick="${i}">${e.title}</button>`).join('')}</div>` : '';
  if (!st.end && !st.done) {
    box.innerHTML = `<section class="band"><div class="wrap startbox">${chooser}
      <h2>${s.name}・${ex.title}</h2>
      <p class="mute">範圍：${ex.set.scope || ''}</p>
      <p>${ex.qs.length} 題選擇題${ex.open?.length ? `＋${ex.open.length} 題非選擇題` : ''}，作答時間 ${ex.minutes} 分鐘。</p>
      <ul class="rules">
        <li>點選項就像用 2B 鉛筆塗卡，再點一次別的選項可以改答案。</li>
        <li>右邊（手機在最下面）是答案卡，可以看哪些還沒塗、點號碼跳過去。</li>
        ${ex.listening ? '<li>每題按「播放」聽英文，限時模式每題最多播 2 次，跟正式考試一樣。建議戴耳機。</li>' : ''}
        ${ex.open?.length ? '<li>非選擇題寫在框裡，交卷後對照評分標準自己給 0–3 分，系統會算加權分數。</li>' : ''}
        <li>時間到會自動交卷。交卷後每題都有詳解，也會分析哪個單元最弱。</li>
      </ul>
      <div class="row"><button id="go">開始限時作答</button><button id="free" class="ghost">練習模式（不計時）</button></div>
    </div></section>`;
    bindPick(box, s);
    const start = timed => { st.timed = timed; st.end = timed ? Date.now() + ex.minutes * 6e4 : -1; st.ans = {}; st.open = {}; st.oscore = {}; st.plays = {}; save(); examView(s, box); };
    box.querySelector('#go').onclick = () => start(true);
    box.querySelector('#free').onclick = () => start(false);
    return;
  }
  const done = st.done;
  const g = done ? grade(ex) : null;
  let html = '';
  let lastP = null;
  ex.qs.forEach((q, i) => {
    if (q.passage && q.passage !== lastP && ex.passages[q.passage]) {
      const p = ex.passages[q.passage];
      html += `<div class="passage"><h4>${p.title || '閱讀下文，回答問題'}</h4>${p.html || ''}</div>`;
    }
    lastP = q.passage || null;
    html += qHTML(q, i, st, done, ex.listening);
  });
  (ex.open || []).forEach((o, i) => {
    html += `<div class="q open" id="o${i}"><h3 class="secthead">非選擇題 第 ${i + 1} 題</h3><div class="stem" style="margin-top:12px"><div>${o.stem}</div></div>${o.fig ? `<div class="fig" style="margin-left:0">${o.fig}</div>` : ''}
      <textarea id="open-${ex.key}-${i}" data-o="${i}" ${done ? 'readonly' : ''} placeholder="寫下你的過程與理由">${esc(st.open[i] || '')}</textarea>
      ${done ? `<div class="explain" style="margin-left:0"><b class="tag">評分標準</b><ul>${o.rubric.map(r => `<li>${r}</li>`).join('')}</ul><b class="tag">參考解法</b><div>${o.sample}</div>
      <p class="row">我給自己：<select data-os="${i}" id="os-${ex.key}-${i}">${[0,1,2,3].map(v => `<option ${+st.oscore[i] === v ? 'selected' : ''}>${v}</option>`).join('')}</select> 分</p></div>` : ''}</div>`;
  });
  const result = done ? resultHTML(ex, g) : '';
  box.innerHTML = `${done ? '' : `<div class="exambar"><span class="timer" id="timer">${st.timed ? '' : '練習模式'}</span><span class="prog"><i id="prog"></i></span><span id="cnt" class="small mute"></span><button id="submit">交卷</button></div>`}
  <section class="band"><div class="wrap">${chooser}${result}
    <div class="examlayout"><div id="qs">${html}</div>
    <aside class="sheet" id="sheet"><div class="row sheethead"><h4>答案卡</h4><button class="ghost sheetclose" id="sheetClose" aria-label="關閉答案卡">關閉</button></div><div class="sheetgrid">${ex.qs.map((q, i) => `<button data-jump="${i}" class="${done ? (st.ans[i] === q.answer ? 'good' : 'bad') : (st.ans[i] != null ? 'done' : '')}" aria-label="第 ${i + 1} 題">${i + 1}</button>`).join('')}</div>
    ${done ? `<p class="small mute">綠色答對、紅色答錯</p><button class="ghost" id="redo" style="width:100%;margin-top:8px">重新作答</button>` : ''}</aside></div>
  </div></section><button class="fab" id="sheetBtn">答案卡</button>`;
  bindPick(box, s);
  box.querySelector('#sheetBtn').onclick = () => box.querySelector('#sheet').classList.toggle('open');
  const update = () => {
    const n = Object.keys(st.ans).length;
    const p = box.querySelector('#prog'); if (p) p.style.width = n / ex.qs.length * 100 + '%';
    const c = box.querySelector('#cnt'); if (c) c.textContent = `已作答 ${n}/${ex.qs.length}`;
  };
  update();
  box.querySelector('#qs').addEventListener('click', e => {
    const b = e.target.closest('.opt');
    if (b && !done) {
      const i = +b.dataset.q, k = +b.dataset.k;
      st.ans[i] = k; save();
      b.parentElement.querySelectorAll('.opt').forEach(o => o.classList.toggle('sel', o === b));
      box.querySelector(`[data-jump="${i}"]`).classList.add('done');
      update();
    }
    const pl = e.target.closest('[data-play]');
    if (pl) play(ex, st, +pl.dataset.play, pl, done);
    const sc = e.target.closest('[data-script]');
    if (sc) { const d = box.querySelector('#sc' + sc.dataset.script); d.hidden = !d.hidden; }
  });
  box.querySelector('#qs').addEventListener('input', e => {
    if (e.target.dataset.o != null) { st.open[e.target.dataset.o] = e.target.value; save(); }
  });
  box.querySelector('#qs').addEventListener('change', e => {
    if (e.target.dataset.os != null) { st.oscore[e.target.dataset.os] = +e.target.value; save(); examView(s, box); }
  });
  box.querySelector('.sheet').addEventListener('click', e => {
    const j = e.target.closest('[data-jump]'); if (j) { box.querySelector('#sheet').classList.remove('open'); document.getElementById('q' + j.dataset.jump).scrollIntoView({behavior:'smooth'}); }
    if (e.target.id === 'sheetClose') box.querySelector('#sheet').classList.remove('open');
  });
  const finish = () => { st.done = true; clearInterval(timerId); try { speechSynthesis.cancel(); } catch (e) {} save(); examView(s, box); scrollTo(0, 0);
    if (window.CHEER) { const g = grade(ex); CHEER.pop(`${esc(ex.title)}：答對 ${g.right} / ${g.total} 題，約 ${esc(g.level)}。`); } };
  const sub = box.querySelector('#submit');
  if (sub) sub.onclick = () => {
    const left = ex.qs.length - Object.keys(st.ans).length;
    ask(left ? `還有 ${left} 題沒作答，確定要交卷嗎？` : '全部都作答了，確定交卷？', finish);
  };
  const redo = box.querySelector('#redo');
  if (redo) redo.onclick = () => { state[ex.key] = {ans:{}, open:{}, oscore:{}, end:null, done:false, timed:true}; save(); examView(s, box); };
  box.querySelectorAll('[data-wrongonly]').forEach(b => b.onclick = () => {
    const on = b.dataset.wrongonly === '1';
    box.querySelectorAll('#qs .q[data-ok="1"]').forEach(q => q.hidden = on);
    box.querySelectorAll('#qs .passage').forEach(p => p.hidden = on);
  });
  clearInterval(timerId);
  if (!done && st.timed) {
    const tick = () => {
      const left = Math.max(0, st.end - Date.now());
      const t = document.getElementById('timer'); if (!t) { clearInterval(timerId); return; }
      t.textContent = `${String(Math.floor(left / 6e4)).padStart(2, '0')}:${String(Math.floor(left / 1e3) % 60).padStart(2, '0')}`;
      t.classList.toggle('low', left < 5 * 6e4);
      if (!left) finish();
    };
    tick(); timerId = setInterval(tick, 1000);
  }
}

function bindPick(box, s) {
  box.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { (state._pick ||= {})[s.id] = +b.dataset.pick; save(); clearInterval(timerId); examView(s, box); });
}

function qHTML(q, i, st, done, listening) {
  const a = st.ans[i];
  const ok = a === q.answer;
  return `<div class="q" id="q${i}" data-ok="${done && ok ? 1 : 0}">
    <div class="stem"><span class="no">${i + 1}.</span><div>${q.stem || ''}</div></div>
    ${q.fig ? `<div class="fig">${q.fig}</div>` : ''}
    ${listening ? `<div class="listen row"><button class="ghost" data-play="${i}">播放題目${!done && st.timed ? `（剩 ${2 - (st.plays?.[i] || 0)} 次）` : ''}</button>${done ? `<button class="ghost" data-script="${i}">看聽力稿</button>` : ''}</div><div class="script" id="sc${i}" hidden>${esc(q.listen || '')}</div>` : ''}
    <div class="opts">${q.options.map((o, k) => {
      const cls = [a === k ? 'sel' : '', done && k === q.answer ? 'right' : '', done && a === k && !ok ? 'wrong' : ''].join(' ');
      return `<button class="opt ${cls}" data-q="${i}" data-k="${k}" ${done ? 'tabindex="-1"' : ''}><span class="bub">${L[k]}</span><span>${o}</span></button>`;
    }).join('')}</div>
    ${done ? `<div class="explain"><b class="tag">${ok ? '答對了' : a == null ? '沒作答' : `你選 (${L[a]})`}・正解 (${L[q.answer]})</b>　<span class="small mute">${q.topic || ''}・${q.level || ''}</span><div>${q.explain || ''}</div></div>` : ''}
  </div>`;
}

function resultHTML(ex, g) {
  const per = Object.entries(g.per).map(([t, [r, n]]) => ({t, r, n, p:r / n})).sort((a, b) => a.p - b.p);
  const weak = per.filter(x => x.p < 0.7).slice(0, 3).map(x => x.t);
  return `<h2>成績單</h2>
  <div class="score">
    <div><small>預估等級</small><b>${g.level}</b></div>
    <div><small>${g.unit === '分' ? '加權分數' : '答對'}</small><b>${g.unit === '分' ? g.value : g.right}</b><small>${g.unit === '分' ? `選擇題答對 ${g.right}/${g.total}` : `共 ${g.total} 題`}</small></div>
    <div><small>先補這裡</small><p style="font-size:18px;font-weight:700;margin:.3em 0 0">${weak.length ? weak.join('、') : '各單元都在七成以上，保持！'}</p></div>
  </div>
  <h3>各單元答對率</h3>
  <div class="bars" style="margin-bottom:24px">${per.map(x => `<div class="bar"><span>${x.t}</span><span><i style="width:${Math.max(x.p * 100, 2)}%;${x.p < 0.7 ? '' : 'background:var(--ok)'}"></i></span><span>${x.r}/${x.n}</span></div>`).join('')}</div>
  <div class="row noprint" style="margin-bottom:10px"><button data-wrongonly="1">只看錯題</button><button class="ghost" data-wrongonly="0">看全部詳解</button></div>`;
}

/* ---------- listening via speech synthesis ---------- */
function play(ex, st, i, btn, done) {
  const q = ex.qs[i];
  st.plays ||= {};
  if (!done && st.timed && (st.plays[i] || 0) >= 2) return;
  let synth;
  try { synth = window.speechSynthesis; } catch (e) {}
  if (!synth) { btn.textContent = '此瀏覽器不支援語音，請看聽力稿'; return; }
  synth.cancel();
  const voices = synth.getVoices().filter(v => /^en[-_]/i.test(v.lang));
  const pickV = re => voices.find(v => re.test(v.name)) || null;
  const female = pickV(/samantha|female|zira|susan|karen|moira|google us english/i) || voices[0] || null;
  const male = pickV(/daniel|alex|male|david|fred|google uk english male|aaron|tom/i) || voices[1] || female;
  (q.listen || '').split('\n').map(x => x.trim()).filter(Boolean).forEach(line => {
    const m = line.match(/^(M|W|Man|Woman|Boy|Girl|Q|Narrator)\s*[:：]\s*(.*)$/i);
    const who = m ? m[1].toUpperCase() : '';
    const u = new SpeechSynthesisUtterance(m ? m[2] : line);
    u.lang = 'en-US'; u.rate = 0.88;
    const v = /^(M|MAN|BOY)$/.test(who) ? male : female;
    if (v) u.voice = v;
    if (/^(M|MAN|BOY)$/.test(who) && v === female) u.pitch = 0.7;
    synth.speak(u);
  });
  if (!done && st.timed) { st.plays[i] = (st.plays[i] || 0) + 1; save(); btn.textContent = `播放題目（剩 ${2 - st.plays[i]} 次）`; if (st.plays[i] >= 2) btn.disabled = true; }
}

/* ---------- writing ---------- */
function writing(s, box) {
  const ws = sets(s.id).filter(x => x.writing);
  const wi = Math.min(state._wpick?.[s.id] ?? 0, ws.length - 1);
  const w = ws[wi].writing; const wk = ws[wi].key === '1' ? 'writing' : 'writing~' + ws[wi].key;
  const st = (state[wk] ||= {text:'', checks:{}});
  const wchooser = ws.length > 1 ? `<div class="row noprint" style="margin-bottom:16px">${ws.map((x, i) => `<button class="${i === wi ? '' : 'ghost'}" data-wp="${i}">${x.title}</button>`).join('')}</div>` : '';
  const checks = ['有扣緊題目，沒有離題', '開頭兩三句就讓人想讀下去', '有一個具體的生活事件或畫面', '段落分明（約 4–5 段）', '結尾有自己的體悟，不只喊口號', '沒有錯字、標點正確'];
  box.innerHTML = `<section class="band"><div class="wrap grid2">
    <div>${wchooser}<h2>寫作測驗・${ws[wi].title}</h2><div>${w.prompt}</div>
      <h3 style="margin-top:22px">下筆前想一想</h3><ul>${(w.tips || []).map(t => `<li>${t}</li>`).join('')}</ul>
      <h3 style="margin-top:22px">級分怎麼給</h3><div class="rub">${(w.rubric || []).map(r => `<div><b>${r.level}</b><span>${r.desc}</span></div>`).join('')}</div>
    </div>
    <div class="wbox"><div class="row" style="justify-content:space-between"><h3 style="margin:0">我的稿紙</h3><span class="mute small" id="wc"></span></div>
      <textarea id="wtext" placeholder="會考寫作 50 分鐘，建議 600 字以上。在這裡打草稿，會自動存在這台裝置。">${esc(st.text)}</textarea>
      <h3 style="margin-top:18px">交卷前自我檢查</h3>
      ${checks.map((c, i) => `<label class="row" style="min-height:40px"><input type="checkbox" id="wchk${i}" data-c="${i}" ${st.checks[i] ? 'checked' : ''} style="width:22px;height:22px"> ${c}</label>`).join('')}
      <button id="wdone" style="margin-top:14px">完成寫作</button>
    </div></div></section>`;
  const t = box.querySelector('#wtext'), wc = box.querySelector('#wc');
  const count = () => wc.textContent = `${t.value.replace(/\s/g, '').length} 字`;
  count();
  t.addEventListener('input', () => { st.text = t.value; save(); count(); });
  box.addEventListener('change', e => { if (e.target.dataset.c != null) { st.checks[e.target.dataset.c] = e.target.checked; save(); } });
  box.querySelectorAll('[data-wp]').forEach(b => b.onclick = () => { (state._wpick ||= {})[s.id] = +b.dataset.wp; save(); writing(s, box); });
  box.querySelector('#wdone').onclick = () => {
    const n = t.value.replace(/\s/g, '').length, k = Object.values(st.checks).filter(Boolean).length;
    if (!n) { ask('稿紙還是空的，要先寫一點嗎？', () => {}); return; }
    st.finished = Date.now(); save();
    if (window.CHEER) CHEER.pop(`寫了 ${n} 字，自我檢查勾了 ${k} / ${checks.length} 項。`);
  };
}

/* ---------- paper ---------- */
function paper(s, box) {
  const all = sets(s.id);
  const si = Math.min(state._paper?.[s.id] ?? 0, all.length - 1);
  const set = all[si];
  const list = exams(s.id).filter(ex => ex.set === set);
  const pchooser = all.length > 1 ? `<div class="row noprint" style="margin-bottom:16px">${all.map((x, i) => `<button class="${i === si ? '' : 'ghost'}" data-pp="${i}">${x.title}</button>`).join('')}</div>` : '';
  let body = '';
  list.forEach(ex => {
    let lastP = null;
    body += `<h2 class="pagebreak">${s.name}・${ex.title}<span class="mute small">　作答時間 ${ex.minutes} 分鐘</span></h2>`;
    ex.qs.forEach((q, i) => {
      if (q.passage && q.passage !== lastP && ex.passages[q.passage]) { const p = ex.passages[q.passage]; body += `<div class="passage"><h4>${p.title || ''}</h4>${p.html || ''}</div>`; }
      lastP = q.passage || null;
      body += `<div class="q"><div class="stem"><span class="no">${i + 1}.</span><div>${q.stem || ''}</div></div>${q.fig ? `<div class="fig">${q.fig}</div>` : ''}<div class="opts">${q.options.map((o, k) => `<div class="opt"><span class="bub">${L[k]}</span><span>${o}</span></div>`).join('')}</div></div>`;
    });
    (ex.open || []).forEach((o, i) => body += `<div class="q"><h3>非選擇題 ${i + 1}</h3><div>${o.stem}</div>${o.fig ? `<div class="fig" style="margin-left:0">${o.fig}</div>` : ''}<div style="height:220px"></div></div>`);
  });
  if (set.writing) body += `<h2 class="pagebreak">寫作測驗</h2>${set.writing.prompt}`;
  let ans = '';
  list.forEach(ex => {
    ans += `<h3>${ex.title}答案</h3><div class="ans">${ex.qs.map((q, i) => `<p><b>${i + 1}. (${L[q.answer]})</b> <span class="small">${q.explain || ''}</span></p>`).join('')}</div>`;
    (ex.open || []).forEach((o, i) => ans += `<h3>非選擇題 ${i + 1} 參考解法</h3><div>${o.sample}</div><ul>${o.rubric.map(r => `<li>${r}</li>`).join('')}</ul>`);
    if (ex.listening) ans += `<h3>聽力稿</h3>${ex.qs.map((q, i) => `<p class="small" style="white-space:pre-line"><b>${i + 1}.</b> ${esc(q.listen || '')}</p>`).join('')}`;
  });
  box.innerHTML = `<section class="band"><div class="wrap paper">${pchooser}
    <p class="mute">範圍：${set.scope || ''}</p>
    <div class="noprint row" style="margin-bottom:18px"><button id="pr">列印試卷</button><label class="row"><input type="checkbox" id="withAns" style="width:22px;height:22px"> 一起印答案與詳解</label></div>
    <p class="noprint small mute" id="prnote">如果按了沒反應：在 Claude 網頁裡列印可能被擋，請改用 GitHub 網站版（siwui816.github.io/cap116-prep）開啟再列印。</p>
    ${body}
    <section id="ansbox" class="pagebreak" hidden><h2>答案與詳解</h2>${ans}</section>
  </div></section>`;
  const cb = box.querySelector('#withAns');
  cb.onchange = () => box.querySelector('#ansbox').hidden = !cb.checked;
  box.querySelector('#pr').onclick = () => { try { window.print(); } catch (e) {} };
  box.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => { (state._paper ||= {})[s.id] = +b.dataset.pp; save(); paper(s, box); });
}

/* ---------- modal ---------- */
function ask(text, yes) {
  const m = document.getElementById('modal');
  document.getElementById('modalText').textContent = text;
  m.hidden = false;
  document.getElementById('modalYes').onclick = () => { m.hidden = true; yes(); };
  document.getElementById('modalNo').onclick = () => { m.hidden = true; };
  document.getElementById('modalYes').focus();
}

/* ---------- router ---------- */
let lastSubj = null;
function route() {
  clearInterval(timerId);
  try { speechSynthesis.cancel(); } catch (e) {}
  const h = (location.hash || '#home').slice(1);
  const [id, view] = h.split('-');
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (ORDER.includes(id) ? id : 'home')));
  if (ORDER.includes(id) && view === 'r14') {
    const i = exams(id).findIndex(ex => ex.set.key === 'r14');
    if (i >= 0) { (state._pick ||= {})[id] = i; save(); }
    subject(id, 'exam');
  } else if (ORDER.includes(id)) subject(id, ['notes', 'exam', 'print'].includes(view) || (view === 'write' && sets(id).some(x => x.writing)) ? view : '');
  else home();
  scrollTo(0, 0);
  /* 從別的地方進到某一科時，跳出進場加油卡（同一科切換分頁不跳） */
  const now = ORDER.includes(id) ? id : null;
  if (now && now !== lastSubj && window.CHEER) CHEER.enter(NAMES[now]);
  lastSubj = now;
  if (h === 'home-cheer') document.getElementById('cheerset')?.scrollIntoView();
}

const topEl = document.querySelector('.top');
const setTop = () => document.documentElement.style.setProperty('--toph', topEl.offsetHeight + 'px');
const topRO = new ResizeObserver(setTop); topRO.observe(topEl);

function start(data) {
  state = Object.keys(data || {}).length ? data : load();
  window.claude?.hot?.snapshot?.(() => state);
  addEventListener('hashchange', route);
  route();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
