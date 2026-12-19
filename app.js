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

/* ---------- activity: 每天練了什麼、連續天數 ---------- */
const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => dkey(new Date());
function touch(kind, n = 1) {
  const d = today();
  const days = (state._days ||= []);
  if (!days.includes(d)) { days.push(d); if (days.length > 400) days.splice(0, days.length - 400); }
  const log = (state._log ||= {});
  (log[d] ||= {})[kind] = (log[d][kind] || 0) + n;
  const ks = Object.keys(log).sort(); while (ks.length > 14) delete log[ks.shift()];
  save();
}
const todayLog = () => (state._log || {})[today()] || {};
function streak() {
  const set = new Set(state._days || []);
  const d = new Date(); let n = 0;
  if (!set.has(dkey(d))) d.setDate(d.getDate() - 1);
  while (set.has(dkey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* ---------- 成績紀錄與曲線 ---------- */
const TRACKS = [['chinese','國文','chinese'],['english-r','英語閱讀','english'],['english-l','英語聽力','english'],['math','數學','math'],['social','社會','social'],['science','自然','science']];
const trackOf = (id, ex) => id === 'english' ? (ex.listening ? 'english-l' : 'english-r') : id;
const r1 = v => Math.round(v * 10) / 10;
const two = x => String(x).padStart(2, '0');
/* 還沒自己給分的非選題（空白的直接算 0 分） */
const pendingOpen = (ex, st) => (ex.open || []).filter((_, i) => st.oscore?.[i] == null && (st.open?.[i] || '').trim()).length;
/* 交卷就記一筆；之後幫非選題給分，會更新同一筆。重新作答會另外記新的一筆 */
function recordScore(id, ex, st) {
  const n = ex.qs.filter((_, i) => st.ans?.[i] != null).length;
  if (!st.done || (!n && !pendingOpen(ex, st))) return;         // 整份空白不記
  const list = (state._hist ||= []);
  let h = st.hid && list.find(x => x.h === st.hid);
  if (!h) {
    if (st.hid) return;                                         // 這筆已經被刪掉，不再加回來
    const t = st.t || Date.now();
    const from = st.t0 || (st.timed && st.end > 0 ? st.end - ex.minutes * 6e4 : 0);
    st.hid = Math.max(t, ...list.map(x => x.h + 1));
    h = {h: st.hid, t, k: ex.key, c: trackOf(id, ex), id};
    if (st.timed && from && t > from) h.u = Math.min(ex.minutes, Math.max(1, Math.round((t - from) / 6e4)));
    list.push(h);
    if (list.length > 500) list.splice(0, list.length - 500);
  }
  const g = grade(ex);
  Object.assign(h, {v: g.unit === '分' ? g.value : r1(g.right / g.total * 100), r: g.right, q: g.total, n, g: g.level, p: pendingOpen(ex, st), f: !st.timed});
}
/* 這個功能上線前就交卷的，也補記一筆 */
function backfill() { ORDER.forEach(id => exams(id).forEach(ex => { const st = state[ex.key]; if (st?.done && !st.hid) recordScore(id, ex, st); })); save(); }
function histOf(c) {
  const seen = {};
  return (state._hist || []).filter(x => x.c === c).sort((a, b) => a.t - b.t || a.h - b.h).map((x, i) => ({...x, no: i + 1, again: (seen[x.k] = (seen[x.k] || 0) + 1) > 1}));
}
const unitOf = c => c === 'math' ? ' 分' : '%';
const exOf = x => exams(x.id).find(e => e.key === x.k);
const paperName = x => (exOf(x)?.set.title || '模擬卷') + (x.again ? '（重寫）' : '');
const md = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()}`; };
const dt = t => { const d = new Date(t); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${two(d.getHours())}:${two(d.getMinutes())}`; };
/* 進步還是退步：看最近 5 次的整體走向（最小平方法的斜率），只有 2 次就直接比。還沒給完分的不算 */
function trendOf(list) {
  const ok = list.filter(x => !x.p), last = ok[ok.length - 1], prev = ok[ok.length - 2];
  if (!list.length) return {k:'none', t:'', msg:''};
  if (list[list.length - 1].p) return {k:'none', t:'', msg:'最近一次的非選擇題還沒給分，給完分才會比較。'};
  if (!prev) return {k:'none', t:'', msg:'再考一次，就能看出進步還是退步。'};
  const w = ok.slice(-5), n = w.length, mx = (n - 1) / 2, my = w.reduce((s, x) => s + x.v, 0) / n, u = last.c === 'math' ? '分' : '個百分點';
  const slope = w.reduce((s, x, i) => s + (i - mx) * (x.v - my), 0) / w.reduce((s, x, i) => s + (i - mx) ** 2, 0);
  const d = r1(last.v - prev.v), lim = n === 2 ? 3 : 2, k = slope >= lim ? 'up' : slope <= -lim ? 'down' : 'flat';
  const step = d > 0 ? `比上一次高 ${d} ${u}` : d < 0 ? `比上一次低 ${-d} ${u}` : '和上一次一樣';
  return {k, t:{up:'越來越好', down:'往下掉了', flat:'差不多'}[k],
    msg:`${step}。${n === 2 ? '' : `看最近 ${n} 次，`}` + {up:'成績往上走，繼續保持！', down:'成績往下走，先訂正錯題、再看重點整理。', flat:'成績很穩定。'}[k]};
}
const ARROW = {up:'<path d="M12 19V5 M6 11l6-6 6 6"/>', down:'<path d="M12 5v14 M6 13l6 6 6-6"/>', flat:'<path d="M5 12h14"/>'};
const tbadge = t => t.t ? `<span class="gtrend ${t.k}"><svg viewBox="0 0 24 24" aria-hidden="true">${ARROW[t.k]}</svg>${t.t}</span>` : '';
/* A、B 等級的門檻換算成和曲線一樣的單位 */
function gateLines(c, id) {
  const ex = exams(id).find(e => trackOf(id, e) === c); if (!ex) return [];
  return ['A', 'B'].map(l => { const v = (ex.levels || []).find(x => x.label === l); return v && {l, v: c === 'math' ? v.min : v.min / ex.qs.length * 100}; }).filter(Boolean);
}
const CHARTMAX = 10;
function scoreChart(c, all) {
  const list = all.slice(-CHARTMAX), id = list[0].id, name = TRACKS.find(t => t[0] === c)[1], u = unitOf(c);
  const W = 340, H = 200, l = 34, rt = 30, tp = 22, b = 42, n = list.length;
  const X = i => n === 1 ? (l + W - rt) / 2 : l + 14 + i * (W - l - rt - 28) / (n - 1), Y = v => tp + (100 - v) * (H - tp - b) / 100;
  const P = list.map((x, i) => [X(i), Y(x.v)]), step = n > 1 ? P[1][0] - P[0][0] : W - l - rt;
  const lab = i => `<text class="cv" x="${P[i][0]}" y="${P[i][1] - 10 > 12 ? P[i][1] - 10 : P[i][1] + 20}" text-anchor="middle">${list[i].v}</text>`;
  /* 日期：同一天只標一次，太擠就跳過，最後一次一定標 */
  const ticks = []; let lastX = P[n - 1][0];
  ticks.push(n - 1);
  for (let i = n - 2; i >= 0; i--) if (md(list[i].t) !== md(list[i + 1].t) && lastX - P[i][0] >= 38) { ticks.push(i); lastX = P[i][0]; }
  return `<div class="chart" data-s="${id}"><svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${name}成績曲線，共 ${all.length} 次，最近一次 ${list[n - 1].v}${u}">
    ${[0, 20, 40, 60, 80, 100].map(v => `<line class="gr" x1="${l}" x2="${W - rt}" y1="${Y(v)}" y2="${Y(v)}"/><text class="ax" x="${l - 7}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
    ${gateLines(c, id).map(g => `<line class="gate" x1="${l}" x2="${W - rt}" y1="${Y(g.v)}" y2="${Y(g.v)}"/><text class="gl" x="${W - rt + 6}" y="${Y(g.v) + 5}">${g.l}</text>`).join('')}
    <line class="cross" y1="${tp}" y2="${H - b}" x1="0" x2="0"/>
    ${n > 1 ? `<polyline class="ln" points="${P.map(p => p.map(r1).join(',')).join(' ')}"/>` : ''}
    ${list.map((x, i) => `<circle class="pt ${x.p ? 'pend' : ''}" cx="${P[i][0]}" cy="${P[i][1]}" r="5"/>`).join('')}
    ${n > 1 ? lab(0) : ''}${lab(n - 1)}
    ${ticks.map(i => `<text class="ax" x="${P[i][0]}" y="${H - b + 18}" text-anchor="middle">${md(list[i].t)}</text>`).join('')}
    <text class="ax" x="${(l + W - rt) / 2}" y="${H - 4}" text-anchor="middle">考試日期（左邊較早，右邊較新）</text>
    ${list.map((x, i) => { const d = `${dt(x.t)}\n${paperName(x)}`; return `<rect class="hit" x="${P[i][0] - step / 2}" y="${tp - 10}" width="${step}" height="${H - tp - b + 34}" tabindex="0" role="img" data-x="${P[i][0] / W * 100}" data-y="${P[i][1] / H * 100}" data-v="${x.v}${u}・${esc(x.g)}" data-d="${esc(d)}${x.p ? '・非選未給分' : ''}" aria-label="第 ${x.no} 次，${esc(d)}，${x.v}${u}，約 ${esc(x.g)}${x.p ? '，非選擇題還沒給分' : ''}"/>`; }).join('')}
  </svg><div class="tip" hidden><b></b><span></span></div></div>`;
}
function bindCharts(el) {
  el.querySelectorAll('.chart').forEach(c => {
    const tip = c.querySelector('.tip'), cr = c.querySelector('.cross'), hits = [...c.querySelectorAll('.hit')], pts = c.querySelectorAll('.pt');
    const off = () => { tip.hidden = true; cr.classList.remove('on'); pts.forEach(p => p.classList.remove('on')); };
    hits.forEach((h, i) => {
      const on = () => {
        off(); tip.hidden = false; tip.querySelector('b').textContent = h.dataset.v; tip.querySelector('span').textContent = h.dataset.d;
        const x = +h.dataset.x, y = +h.dataset.y; tip.style.left = x + '%'; tip.style.top = y + '%';
        tip.style.transform = `translate(${x < 35 ? '-12%' : x > 65 ? '-88%' : '-50%'},${y < 45 ? '14px' : 'calc(-100% - 14px)'})`;
        cr.setAttribute('x1', pts[i].getAttribute('cx')); cr.setAttribute('x2', pts[i].getAttribute('cx')); cr.classList.add('on'); pts[i].classList.add('on');
      };
      h.addEventListener('pointerenter', on); h.addEventListener('focus', on); h.addEventListener('click', on); h.addEventListener('blur', off);
    });
    c.addEventListener('pointerleave', off);
  });
}
function scoreText() {
  const who = (window.CHEER?.name?.() || '').trim();
  return `【會考衝刺站・成績紀錄】${who ? who + '　' : ''}${dt(Date.now())}\n` + TRACKS.map(([c, name]) => {
    const h = histOf(c); if (!h.length) return `\n${name}：還沒有成績`;
    return `\n${name}${trendOf(h).t ? `（${trendOf(h).t}）` : ''}\n` + h.slice(-CHARTMAX).map(x => `  ${dt(x.t)}　${paperName(x)}　${x.v}${unitOf(c)}　約 ${x.g}${x.p ? '（非選未給分）' : ''}`).join('\n');
  }).join('\n');
}
function scoresPage() {
  const H = Object.fromEntries(TRACKS.map(([c]) => [c, histOf(c)]));
  const all = Object.values(H).flat().sort((a, b) => b.t - a.t || b.h - a.h);
  const f = H[state._sf]?.length ? state._sf : 'all', rows = all.filter(x => f === 'all' || x.c === f);
  const nm = c => TRACKS.find(t => t[0] === c)[1];
  const card = ([c, name, id]) => {
    const h = H[c], t = trendOf(h), last = h[h.length - 1], u = unitOf(c);
    if (!last) return `<div class="dcard gcard" data-s="${id}" id="g-${c}"><h3>${name}</h3><p class="mute">還沒有成績。交一份模擬考，就會出現在這裡。</p><p><a class="btn ghost" href="#${id}-exam">去寫模擬考</a></p></div>`;
    return `<div class="dcard gcard" data-s="${id}" id="g-${c}"><div class="ghead"><h3>${name}</h3>${tbadge(t)}</div>
      <p class="gnow"><b>${esc(last.g)}</b><strong>${last.v}${u}</strong><span class="small mute">最近一次（${md(last.t)}）・最高 ${Math.max(...h.map(x => x.v))}${u}・考過 ${h.length} 次</span></p>
      ${scoreChart(c, h)}${h.length > CHARTMAX ? `<p class="small mute">曲線畫最近 ${CHARTMAX} 次，全部成績在下面的清單。</p>` : ''}
      <p class="gmsg">${t.msg}${t.k === 'down' ? ` <a href="#wrong" data-wf="${id}">去訂正</a>・<a href="#${id}-notes">看重點</a>` : ''}</p></div>`;
  };
  app.innerHTML = `<section class="band shead"><div class="wrap"><h1>成績曲線</h1>
    <p class="mute">每次交卷後，日期、成績和作答時間會自動記在這裡。線往上走是進步，往下走就要多複習。</p>
    ${all.length ? `<div class="gsum">${TRACKS.map(([c, name, id]) => { const x = H[c][H[c].length - 1], t = trendOf(H[c]); return `<a data-s="${id}" href="#scores" data-gto="${c}"><small>${name}</small><b>${x ? esc(x.g) : '－'}</b><span>${x ? x.v + unitOf(c) : '還沒考'}${t.t ? `<svg class="${t.k}" viewBox="0 0 24 24" role="img" aria-label="${t.t}">${ARROW[t.k]}</svg>` : ''}</span></a>`; }).join('')}</div>` : ''}
  </div></section>
  <section class="band"><div class="wrap">
    <div class="ggrid">${TRACKS.map(card).join('')}</div>
    <p class="small mute gnote">數學是加權分數（滿分 100），其他科是答對率。虛線是 A、B 等級的大約門檻。同一份卷重寫時，可能因為記得答案而變高，換不同的卷寫會更準。${all.some(x => x.p) ? '空心的點代表非選擇題還沒給分，分數之後會變。' : ''}</p>
    ${all.length ? `<div class="row ghead" style="margin-top:34px"><h2 style="margin:0">每次的成績</h2><span class="row"><button type="button" class="ghost" id="gcopy">複製成績</button><span class="small mute" id="gcopyMsg" role="status"></span></span></div>
    <div class="chips" style="margin-top:12px"><a href="#scores" role="button" data-sf="all" class="${f === 'all' ? 'on' : ''}">全部 ${all.length}</a>${TRACKS.filter(([c]) => H[c].length).map(([c, name, id]) => `<a href="#scores" role="button" data-s="${id}" data-sf="${c}" class="${f === c ? 'on' : ''}">${name} ${H[c].length}</a>`).join('')}</div>
    <ul class="glist">${rows.map(x => { const h = H[x.c].filter(y => !y.p && y.no < x.no).pop(), d = h && !x.p ? r1(x.v - h.v) : null;
      return `<li data-s="${x.id}"><div class="gl1"><b>${nm(x.c)}</b><span>${paperName(x)}</span><time class="small mute">${dt(x.t)}</time></div>
        <div class="gl2"><b>${x.v}${unitOf(x.c)}</b><span>約 ${esc(x.g)}</span><span class="small mute">${d == null ? (x.p ? '非選還沒給分' : '第一次') : d > 0 ? `比上次高 ${d}` : d < 0 ? `比上次低 ${-d}` : '和上次一樣'}</span></div>
        <div class="gl3 small mute">答對 ${x.r}/${x.q} 題${x.n < x.q ? `，${x.q - x.n} 題沒寫` : ''}<br>${x.f ? '練習模式' : x.u ? `用了 ${x.u} 分鐘` : '限時模式'}</div>
        <button type="button" class="ghost gdel" data-del="${x.h}" aria-label="刪除${nm(x.c)}第 ${x.no} 次成績">刪除</button></li>`; }).join('')}</ul>` : ''}
    <p class="small mute">成績只存在這台裝置的這個瀏覽器裡，換裝置或清除瀏覽器資料就看不到。想給老師或家人看，可以按「複製成績」貼到 LINE。</p>
  </div></section>`;
  bindCharts(app);
  const again = () => { const y = scrollY; scoresPage(); scrollTo(0, y); };
  app.querySelectorAll('[data-gto]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById('g-' + a.dataset.gto).scrollIntoView({behavior:'smooth', block:'start'}); });
  app.querySelectorAll('[data-sf]').forEach(b => b.onclick = e => { e.preventDefault(); state._sf = b.dataset.sf; save(); again(); });
  app.querySelectorAll('[data-wf]').forEach(b => b.addEventListener('click', () => { state._wf = b.dataset.wf; save(); }));
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => ask('要刪除這一次的成績嗎？刪除後不能復原。', () => { state._hist = state._hist.filter(x => x.h !== +b.dataset.del); save(); again(); }, '刪除', '取消'));
  const cp = app.querySelector('#gcopy');
  if (cp) cp.onclick = () => copyText(scoreText(), cp, app.querySelector('#gcopyMsg'), '已複製，可以貼上了');
}
/* 複製文字；瀏覽器不給複製時，顯示文字讓人自己選 */
async function copyText(text, btn, msg, okMsg) {
  try { await navigator.clipboard.writeText(text); msg.textContent = okMsg; return; } catch (e) {}
  const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} ta.remove();
  if (ok) { msg.textContent = okMsg; return; }
  msg.textContent = '這個瀏覽器不能自動複製，請長按下面的文字，全選後複製';
  let t = document.getElementById('copyFallback');
  if (!t) { btn.parentElement.insertAdjacentHTML('afterend', '<textarea id="copyFallback" readonly rows="8" style="width:100%;margin-top:10px"></textarea>'); t = document.getElementById('copyFallback'); }
  t.value = text; t.focus(); t.select();
}

/* ---------- 各科進度、最弱單元、錯題 ---------- */
function subjStats(id) {
  const list = exams(id);
  let done = 0, best = null, rank = 99, prog = false;
  list.forEach(ex => {
    const st = state[ex.key]; if (!st) return;
    if (st.done) {
      done++;
      const g = grade(ex), r = (ex.levels || []).findIndex(l => l.label === g.level);
      if (r >= 0 && r < rank) { rank = r; best = g.level; }
    } else if (st.end) prog = true;
  });
  return {total: list.length, done, best, prog};
}
function inProgress() {
  let best = null;
  ORDER.forEach(id => exams(id).forEach((ex, i) => {
    const st = state[ex.key];
    if (st && st.end && !st.done) { const t = st.t || 1; if (!best || t > best.t) best = {id, ex, i, st, t}; }
  }));
  return best;
}
function suggestNext() {
  let pick = null;
  ORDER.forEach(id => { const s = subjStats(id); const r = s.done / Math.max(1, s.total); if (!pick || r < pick.r) pick = {id, r}; });
  const list = exams(pick.id);
  const i = Math.max(0, list.findIndex(ex => !state[ex.key]?.done));
  return {id: pick.id, i, ex: list[i]};
}
function weakTopics() {
  const agg = {};
  ORDER.forEach(id => exams(id).forEach(ex => {
    const st = state[ex.key]; if (!st?.done) return;
    ex.qs.forEach((q, i) => {
      const t = q.topic || '其他', a = (agg[id + '|' + t] ||= {id, t, r: 0, n: 0});
      a.n++; if (st.ans[i] === q.answer) a.r++;
    });
  }));
  return Object.values(agg).filter(a => a.n >= 3).map(a => ({...a, p: a.r / a.n})).filter(a => a.p < 0.85).sort((a, b) => a.p - b.p).slice(0, 3);
}
function wrongItems() {
  const out = [];
  ORDER.forEach(id => exams(id).forEach(ex => {
    const st = state[ex.key]; if (!st?.done) return;
    ex.qs.forEach((q, i) => { if (st.ans[i] !== q.answer) out.push({id, ex, i, q, k: ex.key + ':' + i, fixed: !!state._fixed?.[ex.key + ':' + i]}); });
  }));
  return out;
}
/* 跳到某一科的某一份卷 */
function goExam(id, i) { (state._pick ||= {})[id] = i; save(); if (location.hash === `#${id}-exam`) route(); else location.hash = `#${id}-exam`; }
function bindGo(root) {
  root.querySelectorAll('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); const [id, i] = a.dataset.go.split(':'); goExam(id, +i); });
}

/* ---------- 「這題怪怪的」回報 ---------- */
const FLAGR = ['答案好像錯了', '題目看不懂或有錯字', '圖表有問題', '其他'];
function flagHTML(fk) {
  const f = state._flags?.[fk];
  return `<div class="flag noprint" data-fk="${esc(fk)}"><button type="button" class="flagbtn ${f ? 'on' : ''}" aria-expanded="false">${f ? '已回報 ✓' : '這題怪怪的'}</button></div>`;
}
function flagForm(box) {
  const fk = box.dataset.fk, f = state._flags?.[fk] || {};
  box.insertAdjacentHTML('beforeend', `<div class="flagform">
    <p class="small" style="margin:0 0 8px">哪裡怪怪的？</p>
    <div class="chips">${FLAGR.map(r => `<a href="#" role="button" data-fr="${r}" class="${f.r === r ? 'on' : ''}">${r}</a>`).join('')}</div>
    <input class="flagnote" maxlength="120" placeholder="補一句說明（選填），例如：我算出來是 (C)" value="${esc(f.n || '')}">
    <div class="row"><button type="button" class="flagsend" ${f.r ? '' : 'disabled'}>送出回報</button>${f.r ? '<button type="button" class="ghost flagdel">取消回報</button>' : ''}<button type="button" class="ghost flagclose">關閉</button></div>
    <p class="small mute" style="margin:6px 0 0">回報只存在這台裝置。到「設定」可以複製全部回報傳給老師。</p></div>`);
}
function bindFlags() {
  document.addEventListener('click', e => {
    const box = e.target.closest('.flag'); if (!box) return;
    const fk = box.dataset.fk, form = box.querySelector('.flagform');
    const reset = () => { form?.remove(); box.outerHTML = flagHTML(fk); };
    if (e.target.closest('.flagbtn')) { if (form) form.remove(); else flagForm(box); box.querySelector('.flagbtn').setAttribute('aria-expanded', !form); return; }
    const r = e.target.closest('[data-fr]');
    if (r) { e.preventDefault(); form.querySelectorAll('[data-fr]').forEach(a => a.classList.toggle('on', a === r)); form.dataset.r = r.dataset.fr; form.querySelector('.flagsend').disabled = false; return; }
    if (e.target.closest('.flagsend')) {
      const old = state._flags?.[fk] || {};
      (state._flags ||= {})[fk] = {r: form.dataset.r || old.r, n: form.querySelector('.flagnote').value.trim(), t: Date.now()}; save(); reset(); return;
    }
    if (e.target.closest('.flagdel')) { delete state._flags[fk]; save(); reset(); return; }
    if (e.target.closest('.flagclose')) { form.remove(); return; }
  });
}
function flagList() {
  const out = [];
  Object.entries(state._flags || {}).forEach(([fk, f]) => {
    const [ek, i] = [fk.slice(0, fk.lastIndexOf(':')), +fk.slice(fk.lastIndexOf(':') + 1)];
    let hit = null;
    ORDER.forEach(id => exams(id).forEach(ex => { if (ex.key === ek) hit = {id, ex}; }));
    if (!hit || !hit.ex.qs[i]) return;
    const q = hit.ex.qs[i], txt = (q.stem || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    out.push({fk, f, line: `${NAMES[hit.id]}・${hit.ex.title}・第 ${i + 1} 題`, stem: txt.length > 30 ? txt.slice(0, 30) + '…' : txt});
  });
  return out.sort((a, b) => a.f.t - b.f.t);
}

/* ---------- home：我的儀表板 ---------- */
function home() {
  const target = new Date(2027, 4, 15);
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const days = Math.max(0, Math.round((target - now) / 864e5));
  const name = (window.CHEER?.name?.() || '').trim();
  const wk = '日一二三四五六'[now.getDay()];
  const sk = streak();
  const ip = inProgress();
  const nx = ip ? null : suggestNext();
  const cont = ip
    ? (() => { const n = Object.keys(ip.st.ans).length, tot = ip.ex.qs.length, over = ip.st.timed && ip.st.end > 0 && ip.st.end < Date.now();
        return `<a class="cont" data-s="${ip.id}" href="#${ip.id}-exam" data-go="${ip.id}:${ip.i}">
          <span class="cic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
          <span class="ctx"><small>繼續上次進度</small><b>${NAMES[ip.id]}・${esc(ip.ex.title)}，${over ? '時間到了，去看成績' : n ? `做到第 ${Math.min(n + 1, tot)} 題` : '剛開始'}</b>
          <span class="pbar"><i style="width:${n / tot * 100}%"></i></span></span>
          <span class="btn">${over ? '看成績' : '繼續作答'}</span></a>`; })()
    : `<a class="cont" data-s="${nx.id}" href="#${nx.id}-exam" data-go="${nx.id}:${nx.i}">
        <span class="cic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
        <span class="ctx"><small>建議下一份</small><b>${NAMES[nx.id]}・${esc(nx.ex.title)}</b><span class="small mute">${nx.ex.qs.length} 題・${nx.ex.minutes} 分鐘</span></span>
        <span class="btn">開始</span></a>`;

  const cards = ORDER.map(id => {
    const s = subjStats(id);
    const status = s.prog && !s.done ? '進行中' : s.done ? `${s.done} / ${s.total} 份${s.best ? '・' + esc(s.best) : ''}` : '還沒開始';
    return `<a class="scard" data-s="${id}" href="#${id}"><b>${NAMES[id]}</b><small>${status}</small><span class="pbar"><i style="width:${s.done / Math.max(1, s.total) * 100}%"></i></span></a>`;
  }).join('');

  const lg = todayLog();
  const weak = weakTopics();
  const readSubj = weak[0]?.id || (ip ? ip.id : nx.id);
  const wr = wrongItems().filter(x => !x.fixed).length;
  const tg = ip || nx;
  const tasks = [
    {ok: (lg.read || 0) >= 2, t: `讀 2 張${NAMES[readSubj]}重點卡`, href: `#${readSubj}-notes`, sub: `今天 ${Math.min(lg.read || 0, 2)} / 2`},
    {ok: (lg.exam || 0) >= 1, t: ip ? `把${NAMES[ip.id]}・${ip.ex.title}寫完` : `完成${NAMES[nx.id]}・${nx.ex.title}`, go: `${tg.id}:${tg.i}`, sub: (lg.exam || 0) >= 1 ? '今天已交卷' : ''},
    wr ? {ok: (lg.redo || 0) >= 5, t: '訂正 5 題錯題', href: '#wrong', sub: `今天 ${Math.min(lg.redo || 0, 5)} / 5`}
       : {ok: (lg.write || 0) >= 1, t: '寫一篇作文草稿', href: '#chinese-write', sub: ''}
  ];
  const tick = ok => `<span class="tk ${ok ? 'ok' : ''}" aria-hidden="true">${ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</span>`;

  const r14 = (window.SETS || []).some(x => x.key === 'r14') ? `<div class="strip">
      <b>第二次模擬考衝刺・第 1–4 冊練習卷</b>
      <span class="chips">${ORDER.filter(id => sets(id).some(x => x.key === 'r14')).map(id => `<a data-s="${id}" href="#${id}-r14">${NAMES[id]}</a>`).join('')}</span></div>` : '';

  app.innerHTML = `
  <section class="band dash"><div class="wrap">
    <div class="dhead">
      <div class="hello">
        <p class="mute small">${now.getMonth() + 1} 月 ${now.getDate()} 日・星期${wk}</p>
        <h1>${name ? esc(name) : '同學'}，今天想練哪一科？</h1>
        <p class="mute">${sk ? `已經連續練習 ${sk} 天，今天也來一點` : '今天開始第一天，練一題就算數'}${name ? '' : `・<a href="#settings">設定名字</a>`}</p>
        ${cont}
      </div>
      <div class="cdown">
        ${window.MASCOTS ? MASCOTS.duo('mcd') : ''}
        <div><small>距離會考</small><b>${days}<span>天</span></b><small>2027/5/15（預估）</small></div>
      </div>
    </div>

    <h2 class="dh2">我的五科</h2>
    <div class="scards">${cards}</div>
    ${(state._hist || []).length ? '<p class="glink"><a href="#scores">看每次考試的成績曲線 →</a></p>' : ''}
    ${r14}

    <div class="dgrid">
      <div class="dcard">
        <h3><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16 M9 3v4 M15 3v4"/></svg>今日任務</h3>
        <ul class="tasks">${tasks.map(x => `<li class="${x.ok ? 'ok' : ''}"><a href="${x.href || '#'}" ${x.go ? `data-go="${x.go}"` : ''}>${tick(x.ok)}<span>${esc(x.t)}${x.sub ? `<small>${x.sub}</small>` : ''}</span></a></li>`).join('')}</ul>
      </div>
      <div class="dcard">
        <h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V10 M12 20V4 M19 20v-7"/></svg>最需要加強</h3>
        ${weak.length ? weak.map(w => `<a class="wk" href="#${w.id}-notes" data-q="${esc(w.t)}">
            <span class="row" style="justify-content:space-between"><span>${NAMES[w.id]}・${esc(w.t)}</span><b class="${w.p < 0.5 ? 'bad' : 'mid'}">${Math.round(w.p * 100)}%</b></span>
            <span class="pbar ${w.p < 0.5 ? 'bad' : 'mid'}"><i style="width:${Math.max(w.p * 100, 3)}%"></i></span></a>`).join('')
          + `<p class="small" style="margin:8px 0 0"><a href="#${weak[0].id}-notes" data-q="${esc(weak[0].t)}">看${esc(weak[0].t)}的重點卡 →</a></p>`
          : `<p class="mute small" style="margin:0">交第一份卷之後，這裡會列出答對率最低的單元，點一下就能去看重點卡。</p>`}
      </div>
    </div>
  </div></section>
  <footer>所有模擬題皆為依近年會考風格原創，非歷屆原題。等級換算為約略估計，僅供練習參考。作答紀錄只存在這台裝置的瀏覽器裡。</footer>`;
  bindGo(app);
  app.querySelectorAll('[data-q]').forEach(a => a.addEventListener('click', () => { state._nq = a.dataset.q; save(); }));
}

/* ---------- 考試資訊 ---------- */
function info() {
  app.innerHTML = `
  <section class="band hero"><div class="wrap">
    <div>
      <h1>會考長這樣</h1>
      <p class="lead">以 115 年考程為參考，116 年正式考程以心測中心公告為準。</p>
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
    <div class="card-art">${cardArt()}</div>
  </div></section>
  <section class="band"><div class="wrap">
    <h2>近五年的命題方向</h2>
    <div class="grid2">${[
      ['素養題當家','111 年起全面對應 108 課綱，題目大量包在生活情境裡，先讀懂情境才算得出答案。'],
      ['閱讀量一年比一年大','自然科約 8,000 字、英語文章變長；數學、自然也很吃閱讀理解。'],
      ['圖表題是主菜','115 年自然科約 7 成題目搭配圖表，社會科圖表題也超過一半。'],
      ['時事會入題','酸雨、國際議題、新科技常被包成題目情境，平常看新聞有加分。'],
      ['基本功仍然送分也失分','國文字音字形通過率只有約五成，英語時態判斷年年考。']
    ].map(([t, b]) => `<div class="trend"><b>${t}</b>${b}</div>`).join('')}</div>
    <p class="small mute">整理自 115 年聯合報、TVBS、風傳媒等考後分析，各科細節在科目頁的「出題趨勢」。</p>
  </div></section>
  <footer>所有模擬題皆為依近年會考風格原創，非歷屆原題。等級換算為約略估計，僅供練習參考。</footer>`;
}

/* ---------- 錯題本 ---------- */
function wrongBook() {
  const f = state._wf || 'all', hideFixed = state._wh !== false;
  const all = wrongItems();
  const list = all.filter(x => (f === 'all' || x.id === f) && !(hideFixed && x.fixed));
  const left = all.filter(x => !x.fixed).length;
  const counts = id => all.filter(x => x.id === id && !x.fixed).length;
  app.innerHTML = `
  <section class="band shead wb"><div class="wrap">
    <h1>錯題本</h1>
    <p class="mute">交卷後答錯和沒作答的題目都會收進來。重新選一次，答對就算訂正。${all.length ? `還有 <b>${left}</b> 題待訂正。` : ''}</p>
    <div class="chips" style="margin-top:14px"><a href="#wrong" data-f="all" class="${f === 'all' ? 'on' : ''}">全部 ${left}</a>${ORDER.map(id => `<a href="#wrong" data-f="${id}" data-s="${id}" class="${f === id ? 'on' : ''}">${NAMES[id]} ${counts(id)}</a>`).join('')}</div>
    <label class="row small" style="margin-top:10px;min-height:40px"><input type="checkbox" id="wh" ${hideFixed ? 'checked' : ''} style="width:20px;height:20px"> 隱藏已訂正的題目</label>
  </div></section>
  <section class="band"><div class="wrap wlist">
    ${!all.length ? `<div class="empty">${window.MASCOTS ? MASCOTS.duo('mempty', 'fist') : ''}<h2>錯題本還是空的</h2><p class="mute">先交一份模擬考，答錯的題目會自動收進來，之後在這裡一題一題訂正。</p><a class="btn" href="#home">回首頁選一份卷</a></div>`
      : !list.length ? `<div class="empty">${window.MASCOTS ? MASCOTS.duo('mempty', 'heart') : ''}<h2>這裡都訂正完了</h2><p class="mute">換一科看看，或回首頁再挑一份卷。</p></div>`
      : list.map(x => {
        const p = x.q.passage && x.ex.passages[x.q.passage];
        const mine = state[x.ex.key].ans[x.i];
        return `<article class="wq" data-s="${x.id}" data-k="${x.k}">
          <p class="wmeta"><span class="tag2">${NAMES[x.id]}</span>${esc(x.ex.title)}・第 ${x.i + 1} 題・${esc(x.q.topic || '')}${x.fixed ? '<span class="fixed">已訂正</span>' : ''}</p>
          ${p ? `<details class="passage"><summary>先看題組文章</summary><div>${p.title ? `<h4>${p.title}</h4>` : ''}${p.html || ''}</div></details>` : ''}
          ${x.ex.listening ? `<details class="passage"><summary>看聽力稿</summary><div style="white-space:pre-line">${esc(x.q.listen || '')}</div></details>` : ''}
          <div class="stem"><div>${x.q.stem || ''}</div></div>
          ${x.q.fig ? `<div class="fig" style="margin-left:0">${x.q.fig}</div>` : ''}
          <p class="small mute" style="margin:6px 0">當時選：${mine == null ? '沒作答' : `(${L[mine]})`}</p>
          <div class="opts" style="margin-left:0">${x.q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="bub">${L[k]}</span><span>${o}</span></button>`).join('')}</div>
          <div class="explain" hidden style="margin-left:0"></div>
          ${flagHTML(x.k)}
        </article>`; }).join('')}
  </div></section>`;
  app.querySelectorAll('[data-f]').forEach(a => a.onclick = e => { e.preventDefault(); state._wf = a.dataset.f; save(); wrongBook(); });
  const wh = app.querySelector('#wh'); if (wh) wh.onchange = () => { state._wh = wh.checked; save(); wrongBook(); };
  app.querySelectorAll('.wq').forEach(card => card.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b || card.dataset.answered) return;
    const x = all.find(y => y.k === card.dataset.k); const k = +b.dataset.k, ok = k === x.q.answer;
    card.dataset.answered = '1';
    card.querySelectorAll('.opt').forEach(o => { const kk = +o.dataset.k; o.classList.toggle('right', kk === x.q.answer); o.classList.toggle('wrong', kk === k && !ok); o.tabIndex = -1; });
    const ex = card.querySelector('.explain'); ex.hidden = false;
    ex.innerHTML = `<b class="tag">${ok ? '答對了，訂正完成' : `還不對喔，正解是 (${L[x.q.answer]})`}</b><div>${x.q.explain || ''}</div>`;
    if (ok && !x.fixed) { (state._fixed ||= {})[x.k] = true; touch('redo'); }
    else touch('try');
  }));
}

/* ---------- 設定 ---------- */
function settingsPage() {
  app.innerHTML = `<section class="band shead"><div class="wrap"><h1>設定</h1><p class="mute">名字、加油卡照片和角色都只存在這台裝置。</p></div></section>
    ${window.CHEER ? CHEER.settings() : ''}
    <section class="band" id="flags"><div class="wrap">
      <h2>我回報的題目</h2>
      ${(() => { const fl = flagList(); return fl.length ? `<p class="mute">覺得怪怪的題目都在這裡。複製後貼給老師（例如 LINE），老師確認後會修正網站。</p>
        <ol class="flaglist">${fl.map(x => `<li><b>${esc(x.line)}</b><span class="small mute">${esc(x.stem)}</span><span>原因：${esc(x.f.r)}${x.f.n ? `・${esc(x.f.n)}` : ''}</span></li>`).join('')}</ol>
        <div class="row"><button id="flagCopy">複製回報內容</button>${navigator.share ? '<button id="flagShare" class="ghost">分享給老師</button>' : ''}<span class="small mute" id="flagMsg" role="status"></span></div>`
        : '<p class="mute">還沒有回報。寫題時如果覺得答案或題目怪怪的，按題目下方的「這題怪怪的」就會記在這裡。</p>'; })()}
    </div></section>
    <section class="band"><div class="wrap"><h2>作答紀錄</h2><p class="mute">所有成績、錯題、連續天數都存在這台裝置的瀏覽器裡，清除瀏覽器資料就會不見。</p></div></section>`;
  if (window.CHEER) CHEER.bind(app, () => { const y = scrollY; settingsPage(); scrollTo(0, y); });
  const text = () => '【會考衝刺站・題目回報】\n' + flagList().map((x, n) => `${n + 1}. ${x.line}\n   題目：${x.stem}\n   原因：${x.f.r}${x.f.n ? '\n   說明：' + x.f.n : ''}`).join('\n');
  const cp = app.querySelector('#flagCopy');
  if (cp) cp.onclick = () => copyText(text(), cp, app.querySelector('#flagMsg'), '已複製，可以貼給老師了');
  const sh = app.querySelector('#flagShare');
  if (sh) sh.onclick = () => navigator.share({title: '會考衝刺站題目回報', text: text()}).catch(() => {});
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
  document.body.dataset.s = id;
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
    <p class="readbar noprint"><span>已讀 <b id="rc">0</b> / ${(s.notes || []).length} 張</span><span class="pbar"><i id="rb"></i></span></p>
    <div class="notes" id="notes">${(s.notes || []).map((n, i) => `<article class="note" id="n${i}" data-k="${esc(n.topic + (n.points || []).join(''))}">
      <h3>${n.topic}</h3>
      ${n.hook ? `<p class="hook">${n.hook}</p>` : ''}
      ${n.fig ? `<figure class="nfig">${n.fig}${n.figcap ? `<figcaption>${n.figcap}</figcaption>` : ''}</figure>` : ''}
      <ul>${(n.points || []).map(p => `<li>${p}</li>`).join('')}</ul>
      ${n.mnemonic ? `<div class="mn"><small>口訣</small>${n.mnemonic}</div>` : ''}
      ${n.trap ? `<div class="trap"><small>會考陷阱</small>${n.trap}</div>` : ''}
      ${n.joke ? `<div class="joke"><small>老師碎碎念</small>${n.joke.replace(/^老師碎碎念[：:]\s*/, '')}</div>` : ''}
      <label class="readme noprint"><input type="checkbox" data-read="${i}" ${state._read?.[s.id]?.[i] ? 'checked' : ''}> 讀完了</label>
    </article>`).join('')}</div></div></section>`;
  tidyZhuyin(box);
  const rd = () => { const r = state._read?.[s.id] || {}, n = Object.values(r).filter(Boolean).length, t = (s.notes || []).length; box.querySelector('#rc').textContent = n; box.querySelector('#rb').style.width = n / Math.max(1, t) * 100 + '%'; };
  rd();
  box.addEventListener('change', e => { const i = e.target.dataset.read; if (i == null) return; const r = ((state._read ||= {})[s.id] ||= {}); const was = !!r[i]; r[i] = e.target.checked; if (e.target.checked && !was) touch('read'); else save(); rd(); });
  const cards = [...box.querySelectorAll('.note')];
  const nq = box.querySelector('#nq');
  const filt = q => { const hit = cards.filter(c => !q || c.dataset.k.includes(q)); cards.forEach(c => c.hidden = hit.length ? !hit.includes(c) : false); };
  nq.addEventListener('input', e => filt(e.target.value.trim()));
  if (state._nq) {
    /* 從首頁「最需要加強」點進來：找最接近的重點卡，捲過去並閃一下 */
    const ch = [...new Set(state._nq.replace(/[與和及、，：・\s]/g, ''))]; delete state._nq; save();
    let best = null, top = 0;
    cards.forEach(c => { const t = c.querySelector('h3').textContent; const n = ch.filter(x => t.includes(x)).length; if (n > top) { top = n; best = c; } });
    if (best && top >= Math.min(2, ch.length)) setTimeout(() => { best.classList.add('flash'); best.scrollIntoView({block:'start'}); }, 60);
  }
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
    const start = timed => { st.t = st.t0 = Date.now(); st.timed = timed; st.end = timed ? Date.now() + ex.minutes * 6e4 : -1; st.ans = {}; st.open = {}; st.oscore = {}; st.plays = {}; save(); examView(s, box); };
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
    html += qHTML(q, i, st, done, ex.listening, ex.key);
  });
  (ex.open || []).forEach((o, i) => {
    html += `<div class="q open" id="o${i}"><h3 class="secthead">非選擇題 第 ${i + 1} 題</h3><div class="stem" style="margin-top:12px"><div>${o.stem}</div></div>${o.fig ? `<div class="fig" style="margin-left:0">${o.fig}</div>` : ''}
      <textarea id="open-${ex.key}-${i}" data-o="${i}" ${done ? 'readonly' : ''} placeholder="寫下你的過程與理由">${esc(st.open[i] || '')}</textarea>
      ${done ? `<div class="explain" style="margin-left:0"><b class="tag">評分標準</b><ul>${o.rubric.map(r => `<li>${r}</li>`).join('')}</ul><b class="tag">參考解法</b><div>${o.sample}</div>
      <p class="row">我給自己：<select data-os="${i}" id="os-${ex.key}-${i}">${st.oscore[i] == null ? '<option value="" selected>選分數</option>' : ''}${[0,1,2,3].map(v => `<option value="${v}" ${st.oscore[i] != null && +st.oscore[i] === v ? 'selected' : ''}>${v}</option>`).join('')}</select> 分</p></div>` : ''}</div>`;
  });
  const result = done ? resultHTML(ex, g) + resultCurve(s.id, ex) : '';
  box.innerHTML = `${done ? '' : `<div class="exambar"><span class="timer" id="timer">${st.timed ? '' : '練習模式'}</span><span class="prog"><i id="prog"></i></span><span id="cnt" class="small mute"></span><button id="submit">交卷</button></div>`}
  <section class="band"><div class="wrap">${chooser}${result}
    <div class="examlayout"><div id="qs">${html}</div>
    <aside class="sheet" id="sheet"><div class="row sheethead"><h4>答案卡</h4><button class="ghost sheetclose" id="sheetClose" aria-label="關閉答案卡">關閉</button></div><div class="sheetgrid">${ex.qs.map((q, i) => `<button data-jump="${i}" class="${done ? (st.ans[i] === q.answer ? 'good' : 'bad') : (st.ans[i] != null ? 'done' : '')}" aria-label="第 ${i + 1} 題">${i + 1}</button>`).join('')}</div>
    ${done ? `<p class="small mute">綠色答對、紅色答錯</p><button class="ghost" id="redo" style="width:100%;margin-top:8px">重新作答</button>` : ''}</aside></div>
  </div></section><button class="fab" id="sheetBtn">答案卡</button>`;
  bindPick(box, s); bindCharts(box);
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
      const first = st.ans[i] == null; st.ans[i] = k; st.t = Date.now(); if (first && !Object.keys(st.ans).some(x => +x !== i)) touch('ans'); else save();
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
    if (e.target.dataset.os != null) { if (e.target.value === '') return; st.oscore[e.target.dataset.os] = +e.target.value; recordScore(s.id, ex, st); save(); examView(s, box); }
  });
  box.querySelector('.sheet').addEventListener('click', e => {
    const j = e.target.closest('[data-jump]'); if (j) { box.querySelector('#sheet').classList.remove('open'); document.getElementById('q' + j.dataset.jump).scrollIntoView({behavior:'smooth'}); }
    if (e.target.id === 'sheetClose') box.querySelector('#sheet').classList.remove('open');
  });
  const finish = () => { if (st.done) return; st.done = true; st.t = st.timed && st.end > 0 ? Math.min(Date.now(), st.end) : Date.now(); recordScore(s.id, ex, st); save(); clearInterval(timerId); try { speechSynthesis.cancel(); } catch (e) {} touch('exam'); examView(s, box); scrollTo(0, 0);
    if (window.CHEER) { const g = grade(ex); CHEER.pop(`${esc(ex.title)}：答對 ${g.right} / ${g.total} 題，約 ${esc(g.level)}。`); } };
  const sub = box.querySelector('#submit');
  if (sub) sub.onclick = () => {
    const left = ex.qs.length - Object.keys(st.ans).length;
    ask(left ? `還有 ${left} 題沒作答，確定要交卷嗎？` : '全部都作答了，確定交卷？', finish);
  };
  const redo = box.querySelector('#redo');
  if (redo) redo.onclick = () => ask('要重新作答嗎？這次寫的答案會清掉，成績會留在成績曲線裡。', () => { state[ex.key] = {ans:{}, open:{}, oscore:{}, end:null, done:false, timed:true}; save(); examView(s, box); }, '重新作答', '取消');
  box.querySelectorAll('[data-wrongonly]').forEach(b => b.onclick = () => {
    const on = b.dataset.wrongonly === '1';
    box.querySelectorAll('#qs .q[data-ok="1"]').forEach(q => q.hidden = on);
    box.querySelectorAll('#qs .passage').forEach(p => p.hidden = on);
  });
  tidyTables(box);
  tidyZhuyin(box);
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

/* 注音不要在中間斷行，例如「ㄐㄧˋ」被拆成兩行 */
function tidyZhuyin(box) {
  const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), hits = [];
  while (w.nextNode()) if (/[ㄅ-ㄩ]/.test(w.currentNode.data) && !w.currentNode.parentElement.closest('svg,textarea,script,style')) hits.push(w.currentNode);
  hits.forEach(n => {
    const s = document.createElement('span');
    s.innerHTML = esc(n.data).replace(/˙?[ㄅ-ㄩ]+[ˊˇˋ˙]?/g, m => `<span style="white-space:nowrap">${m}</span>`);
    n.replaceWith(...s.childNodes);
  });
}

/* 手機上表格第一欄的短詞（代號、項目、週五）不要拆成直排；會讓表格超出畫面的話就維持原樣 */
function tidyTables(box) {
  box.querySelectorAll('table').forEach(t => {
    const cells = [...t.querySelectorAll('tr > :first-child')].filter(c => c.textContent.trim().length <= 5);
    cells.forEach(c => c.style.whiteSpace = 'nowrap');
    if (t.offsetWidth > t.parentElement.clientWidth) cells.forEach(c => c.style.whiteSpace = '');
  });
}

function bindPick(box, s) {
  box.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { (state._pick ||= {})[s.id] = +b.dataset.pick; save(); clearInterval(timerId); examView(s, box); });
}

function qHTML(q, i, st, done, listening, exKey) {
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
    ${exKey ? flagHTML(exKey + ':' + i) : ''}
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

function resultCurve(id, ex) {
  const c = trackOf(id, ex), h = histOf(c); if (!h.length) return '';
  const t = trendOf(h);
  return `<div class="gres noprint"><div class="ghead"><h3>${TRACKS.find(x => x[0] === c)[1]}成績曲線</h3>${tbadge(t)}</div>${scoreChart(c, h)}<p class="gmsg">${t.msg} <a href="#scores">看全部成績</a></p></div>`;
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
  const male = pickV(/daniel|\balex\b|\bmale\b|david|fred|aaron|\btom\b/i) || voices[1] || female;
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
    if (!n) { ask('稿紙還是空的，先寫一點再按完成吧。', () => {}, '好，去寫', '關閉'); return; }
    st.finished = Date.now(); touch('write');
    if (window.CHEER) CHEER.pop(`寫了 ${n} 字，自我檢查勾了 ${k} / ${checks.length} 項。`);
  };
}

/* ---------- paper ---------- */
function paper(s, box) {
  const all = sets(s.id);
  const si = Math.min(state._paper?.[s.id] ?? 0, all.length - 1);
  const set = all[si];
  const list = exams(s.id).filter(ex => ex.set.key === set.key);
  const pchooser = all.length > 1 ? `<div class="row noprint" style="margin-bottom:16px">${all.map((x, i) => `<button class="${i === si ? '' : 'ghost'}" data-pp="${i}">${x.title}</button>`).join('')}</div>` : '';
  let body = '';
  list.forEach((ex, xi) => {
    let lastP = null;
    body += `<h2 class="${xi ? 'pagebreak' : ''}">${s.name}・${ex.title}<span class="mute small">　作答時間 ${ex.minutes} 分鐘</span></h2>`;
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
function ask(text, yes, yesText = '確定交卷', noText = '再檢查一下') {
  const m = document.getElementById('modal');
  document.getElementById('modalText').textContent = text;
  document.getElementById('modalYes').textContent = yesText; document.getElementById('modalNo').textContent = noText;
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
  delete document.body.dataset.s;
  const navKey = ORDER.includes(id) ? id : h === 'home-cheer' ? 'settings' : ['wrong', 'scores', 'info', 'settings'].includes(id) ? id : 'home';
  document.querySelectorAll('#nav a, #tools a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + navKey));
  if (ORDER.includes(id) && view === 'r14') {
    const i = exams(id).findIndex(ex => ex.set.key === 'r14');
    if (i >= 0) { (state._pick ||= {})[id] = i; save(); }
    subject(id, 'exam');
  } else if (ORDER.includes(id)) subject(id, ['notes', 'exam', 'print'].includes(view) || (view === 'write' && sets(id).some(x => x.writing)) ? view : '');
  else if (id === 'wrong') wrongBook();
  else if (id === 'scores') scoresPage();
  else if (id === 'info') info();
  else if (id === 'settings' || h === 'home-cheer') settingsPage();
  else home();
  scrollTo(0, 0);
  /* 從別的地方進到某一科時，跳出進場加油卡（同一科切換分頁不跳） */
  const now = ORDER.includes(id) ? id : null;
  if (now && now !== lastSubj && window.CHEER) CHEER.enter(NAMES[now]);
  lastSubj = now;

}

const topEl = document.querySelector('.top');
const setTop = () => document.documentElement.style.setProperty('--toph', topEl.offsetHeight + 'px');
const topRO = new ResizeObserver(setTop); topRO.observe(topEl);

function start(data) {
  state = Object.keys(data || {}).length ? data : load();
  /* 正解位置重排後，把舊作答紀錄換到新位置（每一版只做一次） */
  const R = window.REMAP;
  if (R && (state._remap || 0) < R.version) {
    Object.entries(R.map).forEach(([k, m]) => { const st = state[k]; if (!st || !st.ans) return; Object.entries(m).forEach(([i, p]) => { if (st.ans[i] != null) st.ans[i] = p[st.ans[i]]; }); });
    state._remap = R.version; save();
  }
  backfill();
  window.claude?.hot?.snapshot?.(() => state);
  addEventListener('hashchange', route);
  bindFlags();
  route();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
