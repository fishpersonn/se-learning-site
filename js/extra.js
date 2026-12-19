/* 第二、四層區塊：模式對照區、自檢抽屜；以及「人守住什麼」、穩定度徽章資料 */

// 每個階段：AI 省了什麼／人不能交出去的判斷
const HUMAN_ROLES = {
  1: { saves: ['整理訪談逐字稿、競品摘要', '列出風險與盲點清單', '起草目標與現況文件'], keeps: ['決定「為什麼做」與成功指標', '決定哪些風險可以接受', '決定範圍：什麼先做、什麼不做'] },
  2: { saves: ['展開例外流程、發散「如果失敗呢」', '建立詞彙表初稿', '生成 Given-When-Then 草稿'], keeps: ['確認每個例外「該怎麼處理」', '決定需求優先順序與範圍', '確認詞彙表的定義沒有歧義'] },
  3: { saves: ['比較多個架構方案的優缺點', '起草 ADR 與架構圖', '列出介面與 Port 清單'], keeps: ['決定邊界與取捨', '劃定「確定性」與「機率性」的分界', '隱私、合規與成本底線'] },
  4: { saves: ['由 OIM 推導 DCD', '機械式重構（搬移、改名、抽類別）', '建議適合的設計模式'], keeps: ['責任分配是否合理', '判斷是否真有痛點才升級抽象（三次法則）', '重構前堅持先有特徵測試'] },
  5: { saves: ['依規格產出程式與樣板', '補型別、註解、文件', '寫 PR 說明與變更圖'], keeps: ['審查並真正理解每個 PR', '不可逆動作的核准（HITL）', '守住 Practitioner 底線：核心能力要親手做過'] },
  6: { saves: ['批量生成參數化測試案例', '補齊邊界值與格式', '產生測試替身雛形'], keeps: ['預期結果（Oracle）必須源自需求', '禁止 AI 為了過關修改測試', '判斷斷言夠不夠強（突變測試）'] },
  7: { saves: ['撰寫契約測試與模擬回應', '設定 CI 管線', '整理外部 API 文件摘要'], keeps: ['以真實文件與真實回應驗證契約', '決定測試環境與資料的安全邊界', '決定哪些路徑值得 E2E'] },
  8: { saves: ['生成 Eval 題庫初稿與攻擊語句', '輔助批改（LLM-as-judge）', '整理失敗案例'], keeps: ['訂定通過門檻（高風險 100%）', '定期人工校準 AI 裁判', '決定能不能發布'] },
  9: { saves: ['彙整線上日誌、發現異常模式', '整理並去識別化壞案例', '起草回顧報告'], keeps: ['驗收簽核與責任歸屬', '解讀指標、判斷根因（防止被刷數據）', '決定回滾、凍結與是否繼續放量'] }
};

// 穩定度／提醒徽章：t = 類型
const BADGES = {
  Playwright: { t: 'tool', s: '工具已更新', d: '舊的 HttpUnit 與 frame 頁面模型已退場，但「測試案例＝導航路徑＋輸入值」的觀念仍然有效。' },
  SLO: { t: 'new', s: '取代舊做法', d: '取代傳統「零失效法」的一次性停止準則，更適合持續部署與 AI 系統。' },
  CMMI: { t: 'note', s: '名稱依版本', d: '各級別的名稱與版本（舊版 vs 現行版）略有差異；重點是「由救火走向量化與持續改進」。' },
  Waterfall: { t: 'stable', s: '歷史觀念', d: '現場很少純瀑布，但理解它才懂為何有 V 模型與左移。' },
  'Rule of Three': { t: 'exam', s: '容易誤用', d: '常見錯誤是第一天就套模式；沒有真實痛點前不要升級設計層次。' },
  Hexagonal: { t: 'exam', s: '重點觀念', d: '把依賴反轉做到極致；是 C1–C5 全部過關的設計層次。' },
  'Test Oracle': { t: 'exam', s: '易漏重點', d: '預期值必須源自需求，不可從實作反推——AI 時代最容易犯的錯。' },
  EP_BVA: { t: 'exam', s: '常考重點', d: '等價分割與邊界值是黑箱測試的核心方法。' },
  Eval: { t: 'new', s: 'AI 新觀念', d: '傳統軟體沒有，專為機率性輸出而生的評估方法。' },
  TDD: { t: 'stable', s: '觀念穩定', d: '紅—綠—重構；在 AI 時代，先寫測試等於先寫最精確的規格。' }
};
const BADGE_CLS = { tool: 'amber', new: 'green', note: 'indigo', stable: 'blue', exam: 'rose' };
const badgeHTML = k => BADGES[k] ? `<span class="bdg ${BADGE_CLS[BADGES[k].t]}" title="${esc(BADGES[k].d)}">${esc(BADGES[k].s)}</span>` : '';

const GOF_ROWS = [
  ['下單 Controller 包辦一切', 'Controller 算錢、寫 SQL', 'Extract Class、Move Method', ['GRASP|Controller／Expert／Creator']],
  ['SQL 散落、想換 LLM 廠商', '業務流程綁死 DB 或單一 SDK', 'Extract Interface／Repository', ['Repository', 'Bridge']],
  ['折扣活動常變', '冗長的 if promo / elif 鏈', 'Replace Conditional with Polymorphism', ['Strategy']],
  ['建立付款或工具類別的 if 鏈', '新增廠商仍要修改 Factory', 'Introduce Registry Dictionary', ['Factory']],
  ['各家付款 API 形狀不一', '參數、單位、回傳格式不同', 'Introduce Unified Interface', ['Adapter']],
  ['核准、取消回補、AI 確認', '重複流程、缺少反向操作', 'Replace Method with Method Object', ['Command']],
  ['套餐裡還有小套餐', '巢狀 if 與多層 for 迴圈', 'Polymorphism＋遞迴結構', ['Composite']],
  ['多個 AI 助理流程高度相似', 'loop／步數上限被複製貼上', 'Pull Up Skeleton Method', ['Template Method']]
];
const PR_CHECKLIST = [
  '這個 PR 只做「一件事」嗎？（一個目的、一個主題）',
  '變更量夠小，我能完整讀完並說出每一段在做什麼嗎？',
  '有對應的測試嗎？預期值是從需求來的，而不是從程式碼反推？',
  '有沒有 AI 偷偷修改或刪除既有測試？',
  '新增功能是「新增檔案」，還是在改一堆既有檔案？（OCP）',
  '價格、權限、扣款這類規則，是否由確定性程式負責？',
  'AI 的輸出有 Schema 驗證與白名單嗎？失敗有退路嗎？',
  '不可逆動作有人工核准（HITL）嗎？',
  '重大決策有沒有補一份 ADR？',
  'CI 全綠，而且我知道每一關在檢查什麼？'
];

/* ───── 第二層：模式對照區 ───── */
function pagePatterns() {
  return `
  <header class="shead indigo"><span class="badge indigo">區塊 ② ・因果與模式對照</span>
    <h1>知道名詞不夠，要知道「什麼情境用哪個」 <small>Patterns &amp; Trade-offs</small></h1>
    <p class="lead">軟體工程的重點永遠是<b>取捨</b>。這一區把「改需求會動到哪裡」「哪種壞味道對應哪個模式」「改前 vs 改後」並排給你看。</p></header>
  <section class="sec"><h2>⓪ 先看地圖：GoF 23 個模式與依賴方向</h2>${visBlock('GoF', true)}${visBlock('Dependency', true)}</section>
  <section class="sec"><h2>① C1–C5 矩陣：同一個變更，五種設計差多少</h2><p class="muted">選層次與變更，看代價；也可直接點矩陣的格子。</p><div class="card" id="patLab"></div></section>
  <section class="sec"><h2>② 壞味道 → 重構手法 → 對應模式</h2>
    <div class="table-wrap"><table class="matrix tall"><thead><tr><th>壞味道／情境</th><th>徵兆</th><th>重構手法</th><th>對應 Pattern</th></tr></thead><tbody>
    ${GOF_ROWS.map(r => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td><td class="mono">${esc(r[2])}</td><td>${r[3].map(x => { const [k, l] = x.split('|'); return chip(k, l); }).join(' ')}</td></tr>`).join('')}</tbody></table></div>
    <div class="callout warn"><b>⚠️ 別過度設計：</b>${chip('Rule of Three')} 沒有真實痛點前，不要把簡單系統升到層次 4 或 5。類別從 2 個變 12 個，也是一種代價。</div></section>
  <section class="sec"><h2>③ 改前 vs 改後（點開看對照）</h2>
    ${['God Class', 'Repository', 'Strategy', 'Factory', 'Adapter', 'Command', 'Composite', 'Bridge', 'Template Method', 'Refactoring', 'Trade-off'].map((k, i) => visBlock(k, i === 0)).join('')}</section>
  <section class="finish"><div class="pn"><a href="#/stage/4">← 第 4 階段・細部設計</a><a href="#/ai">下一區：AI 治理 →</a></div></section>`;
}
function initPatterns() { WIDGETS.designLab.render($('#patLab')); }

/* ───── 第四層：自檢抽屜 ───── */
function pageToolkit() {
  return `
  <header class="shead"><span class="badge">區塊 ④ ・隨查與自檢</span>
    <h1>自檢抽屜 <small>Toolkit</small></h1>
    <p class="lead">兩種用法：<b>考前速查</b>（隨機抽題、名詞連連看）；或<b>跟著專題逐步勾關卡</b>（每個階段的交付物、PR 審查清單）。進度存在你的瀏覽器。</p>
    <div class="tags"><a class="fchip" href="#/toolkit" data-jump="tk-drill">🎯 隨機抽題</a><a class="fchip" href="#/toolkit" data-jump="tk-match">🔗 名詞連連看</a><a class="fchip" href="#/toolkit" data-jump="tk-gates">✅ 專題關卡</a><a class="fchip" href="#/toolkit" data-jump="tk-pr">🧾 PR 審查清單</a><a class="fchip" href="#/glossary">📚 名詞辭典</a></div></header>
  <section class="sec" id="tk-drill"><h2>🎯 考前速查：隨機抽題</h2><div class="card" id="drill"></div></section>
  <section class="sec" id="tk-match"><h2>🔗 名詞連連看</h2><p class="muted">左邊挑一個名詞，再選右邊對應的白話解釋。</p><div class="card match" id="termMatch"></div></section>
  <section class="sec" id="tk-gates"><h2>✅ 跟著專題勾關卡</h2><p class="muted">把你自己專案在每個階段該交的東西逐項勾選。</p><div class="card" id="gates"></div></section>
  <section class="sec" id="tk-pr"><h2>🧾 PR 審查清單（AI 時代版）</h2><div class="card" id="prList"></div></section>`;
}
function initToolkit() {
  /* 抽題 */
  const ALLQ = STAGES.flatMap(s => s.quiz.map(q => ({ ...q, stage: s.id })));
  const root = $('#drill'); let st = 0, pool = [], i = 0, score = 0, wrong = [];
  const shuffle = a => [...a].sort(() => Math.random() - .5);
  const setup = () => {
    root.innerHTML = `<div class="tags" id="drSt"><span class="muted">範圍：</span><button class="fchip on" data-s="0">全部</button>${STAGES.map(s => `<button class="fchip" data-s="${s.id}">${s.id}</button>`).join('')}</div><div id="drBody" style="margin-top:12px"></div>`;
    start();
  };
  const start = () => { pool = shuffle(ALLQ.filter(q => !st || q.stage === st)).slice(0, 10); i = 0; score = 0; wrong = []; show(); };
  const show = () => {
    const b = $('#drBody', root);
    if (i >= pool.length) { b.innerHTML = `<p class="big">完成！答對 <b>${score}/${pool.length}</b></p>${wrong.length ? `<div class="vnote"><b>需要複習：</b>${wrong.map(w => `第 ${w.stage} 階段「${esc(w.q.slice(0, 22))}…」`).join('<br>')}</div>` : '<p>🎉 全對！</p>'}<button class="btn small" id="drAgain">再抽一輪</button>`; return; }
    const q = pool[i];
    b.innerHTML = `<small class="muted">第 ${i + 1}/${pool.length} 題 ・來自第 ${q.stage} 階段</small><div class="qz" style="margin:6px 0"><p class="qq">${esc(q.q)}</p><div class="qo">${q.opts.map((o, j) => `<button data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="qf" hidden></div></div><button class="btn small" id="drNext" hidden>下一題 →</button>`;
  };
  root.addEventListener('click', e => {
    const f = e.target.closest('#drSt button');
    if (f) { st = +f.dataset.s; $$('#drSt button', root).forEach(x => x.classList.toggle('on', x === f)); start(); return; }
    if (e.target.id === 'drAgain') { start(); return; }
    if (e.target.id === 'drNext') { i++; show(); return; }
    const o = e.target.closest('.qo button'); if (!o || o.disabled) return;
    const q = pool[i], j = +o.dataset.j; $$('.qo button', root).forEach((x, k) => { x.disabled = true; if (k === q.a) x.classList.add('good'); });
    if (j === q.a) score++; else { o.classList.add('bad'); wrong.push(q); }
    const fb = $('.qf', root); fb.hidden = false; fb.innerHTML = (j === q.a ? '✅ ' : '❌ ') + esc(q.why); $('#drNext', root).hidden = false;
    if (i === pool.length - 1) $('#drNext', root).textContent = '看結果';
  });
  setup();

  /* 名詞連連看 */
  const keys = shuffle(Object.keys(GLOSSARY)).slice(0, 6);
  const tm = $('#termMatch'); let sel = null, solved = 0;
  tm.innerHTML = `<div class="m-col">${keys.map(k => `<button class="m-i" data-side="l" data-k="${esc(k)}">${esc(GLOSSARY[k].zh)}</button>`).join('')}</div><div class="m-col">${shuffle(keys).map(k => `<button class="m-i" data-side="r" data-k="${esc(k)}">${esc(GLOSSARY[k].plain)}</button>`).join('')}</div><div class="m-msg" id="tmMsg">先選左邊一個名詞　<button class="btn small" id="tmNew">換一批</button></div>`;
  tm.addEventListener('click', e => {
    if (e.target.id === 'tmNew') { route(); return; }
    const b = e.target.closest('.m-i'); if (!b || b.classList.contains('ok')) return;
    if (b.dataset.side === 'l') { $$('.m-i[data-side="l"]', tm).forEach(x => x.classList.remove('pick')); b.classList.add('pick'); sel = b; return; }
    if (!sel) { $('#tmMsg').textContent = '請先選左邊的名詞'; return; }
    if (sel.dataset.k === b.dataset.k) { sel.classList.remove('pick'); sel.classList.add('ok'); b.classList.add('ok'); solved++; sel = null; $('#tmMsg').innerHTML = solved === keys.length ? '🎉 全部配對成功！ <button class="btn small" id="tmNew">換一批</button>' : '✅ 正確！'; }
    else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); $('#tmMsg').textContent = '❌ 不太對，再想想'; }
  });

  /* 專題關卡 */
  store.d.gates = store.d.gates || {}; store.d.pr = store.d.pr || {};
  const g = $('#gates');
  const drawGates = () => {
    const total = STAGES.reduce((n, s) => n + s.outputs.length, 0), done = Object.values(store.d.gates).filter(Boolean).length;
    g.innerHTML = `<div class="prog-line"><b>${done}/${total}</b><div class="bar"><i class="g" style="width:${done / total * 100}%"></i></div></div>` + STAGES.map(s => `
      <details class="gate" ${s.outputs.some((_, j) => store.d.gates[s.id + '-' + j]) ? 'open' : ''}><summary><span class="badge ${s.color}">STEP ${s.id}</span> ${esc(s.name)} <em>${s.outputs.filter((_, j) => store.d.gates[s.id + '-' + j]).length}/${s.outputs.length}</em></summary>
      ${s.outputs.map((o, j) => `<label class="chk-row"><input type="checkbox" data-g="${s.id}-${j}" ${store.d.gates[s.id + '-' + j] ? 'checked' : ''}> ${esc(o)}</label>`).join('')}</details>`).join('');
  };
  g.addEventListener('change', e => { const k = e.target.dataset.g; if (!k) return; store.d.gates[k] = e.target.checked; store.save(); const open = $$('.gate', g).map(d => d.open); drawGates(); $$('.gate', g).forEach((d, n) => d.open = open[n]); });
  drawGates();
  const p = $('#prList');
  p.innerHTML = PR_CHECKLIST.map((t, i) => `<label class="chk-row"><input type="checkbox" data-p="${i}" ${store.d.pr[i] ? 'checked' : ''}> ${esc(t)}</label>`).join('') + '<button class="btn small ghost" id="prReset" style="margin-top:8px">清除勾選</button>';
  p.addEventListener('change', e => { if (e.target.dataset.p !== undefined) { store.d.pr[e.target.dataset.p] = e.target.checked; store.save(); } });
  p.addEventListener('click', e => { if (e.target.id === 'prReset') { store.d.pr = {}; store.save(); $$('input', p).forEach(x => x.checked = false); } });
}

/* 把程式識別字轉成等寬字體（只處理一般文字節點） */
function monoify(root) {
  const re = /\b(?:[A-Z][a-z0-9]+){2,}\b|\b[A-Za-z0-9_-]+\.(?:md|py|js|json|yml)\b|\b[a-z]+(?:_[a-z0-9]+)+\b|\b[A-Z]{2,}(?:_[A-Z0-9]+)+\b|\b\w+\(\)/g;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode(n) {
    const p = n.parentElement; if (!p || p.closest('pre,code,button,svg,script,style,textarea,input,.mono,.term')) return NodeFilter.FILTER_REJECT;
    return re.test(n.nodeValue) ? (re.lastIndex = 0, NodeFilter.FILTER_ACCEPT) : NodeFilter.FILTER_REJECT; } });
  const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n => { re.lastIndex = 0; const f = document.createDocumentFragment(); let last = 0, m, s = n.nodeValue;
    while ((m = re.exec(s))) { f.append(s.slice(last, m.index)); const c = document.createElement('span'); c.className = 'id'; c.textContent = m[0]; f.append(c); last = m.index + m[0].length; }
    f.append(s.slice(last)); n.replaceWith(f); });
}
