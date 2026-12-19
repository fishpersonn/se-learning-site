/* 軟體工程學習站：路由、頁面渲染、名詞視窗、進度與測驗 */
const STORE_KEY = 'se-learn-v1';
const store = (() => {
  let d; try { d = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { d = {}; }
  d.done = d.done || {}; d.quiz = d.quiz || {}; d.seen = d.seen || {}; d.mode = d.mode || 'both'; d.theme = d.theme || '';
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch {} };
  return { d, save };
})();

/* ───── 名詞膠囊與富文字 ───── */
function chip(key, label) {
  const g = GLOSSARY[key];
  const text = label || (g ? g.zh.replace(/（.*$/, '') : key);
  if (!g) return esc(text);
  return `<button type="button" class="term" ${typeof ACRO!=='undefined'&&ACRO[key]?`title="${esc(ACRO[key][0])}（${esc(ACRO[key][1])}）" `:''}data-term="${esc(key)}">${esc(text)}</button>`;
}
const rich = s => String(s).replace(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g, (_, k, l) => chip(k.trim(), l));

/* ───── 名詞視窗 ───── */
function openTerm(key) {
  const g = GLOSSARY[key]; if (!g) return;
  const meta = GLOSSARY_META.map[key] || [];
  const stages = (meta[1] || []).map(n => `<a href="#/stage/${n}" class="stage-link" data-close>第 ${n} 階段・${STAGES[n - 1].name}</a>`).join('');
  $('#modalTitle').textContent = g.zh;
  $('#modalCat').textContent = GLOSSARY_META.cats[meta[0]] || '名詞';
  const bd = BADGES[key] ? `<div class="mb bdg-note">${badgeHTML(key)} ${esc(BADGES[key].d)}</div>` : '';
  $('#modalBody').innerHTML = acroBanner(key) + bd + `
    <div class="mb plain"><h5>💡 白話解釋（一句話秒懂）</h5><p class="big">${rich(g.plain)}</p></div>
    <div class="mb life"><h5>☕ 生活中的例子</h5><p>${rich(g.life)}</p></div>
    <div class="mb pro"><h5>📘 專業解釋</h5><p>${rich(g.pro)}</p></div>
    ${VIS[key] ? `<div class="mb visw">${visBlock(key, true, false)}</div>` : ''}
    <div class="mb3">
      <div class="why"><h5>❓ 為什麼需要？（前因）</h5><p>${rich(g.why)}</p></div>
      <div class="how"><h5>🛠️ 怎麼做？（做法）</h5><p>${rich(g.how)}</p></div>
      <div class="res"><h5>✨ 帶來什麼？（後果）</h5><p>${rich(g.result)}</p></div>
    </div>
    ${stages ? `<div class="mb where"><h5>📍 你會在這些階段遇到它</h5><div>${stages}</div></div>` : ''}`;
  expandAcro($('#modalBody'), key); monoify($('#modalBody')); const m = $('#modal'); m.hidden = false; document.body.classList.add('lock');
  $('#modalBox').scrollTop = 0; $('#modalClose').focus();
  store.d.seen[key] = 1; store.save();
}
function closeTerm() { $('#modal').hidden = true; document.body.classList.remove('lock'); }

/* ───── 圖解 ───── */
const STAGE_VIS = {
  1: ['V-Model', 'Waterfall', 'Stakeholder', 'Acceptance Criteria', 'Verification vs Validation'],
  2: ['Use Case', 'Domain Model', 'Functional vs NFR', 'Traceability', 'Iteration', 'User Story'],
  3: ['Layered Architecture', 'Dependency', 'Hexagonal', 'ADR', 'Trade-off', 'Memory Layer', 'Knowledge Graph'],
  4: ['GoF', 'OIM', 'DCD', 'GRASP', 'BCE', 'Strategy', 'Adapter', 'Composite', 'Observer', 'State', 'Decorator', 'Abstract Factory', 'Builder', 'Singleton', 'Prototype', 'Facade', 'Proxy', 'Flyweight', 'Chain of Responsibility', 'Iterator', 'Mediator', 'Memento', 'Visitor', 'Interpreter', 'Refactoring', 'God Class'],
  5: ['Structured Output', 'Guardrail', 'Fallback', 'HITL', 'AGENTS.md', 'Cognitive Debt'],
  6: ['TDD', 'Unit Test', 'EP_BVA', 'Test Oracle', 'Test Double', 'Mutation Testing', 'Code Coverage'],
  7: ['pyramid', 'Integration Test', 'Contract Test', 'CI/CD', 'Playwright'],
  8: ['System Test', 'Decision Table', 'Eval', 'Prompt Injection', 'Non-determinism', 'Hallucination'],
  9: ['Acceptance Test', 'SLO', 'Error Budget', 'Canary Release', 'Shift-Right']
};
function visBlock(key, open, asDetails = true) {
  const v = VIS[key]; if (!v) return '';
  const inner = `<div class="vbody">${rich(v.body)}</div>${v.read ? `<div class="vread"><b>🔎 怎麼看這張圖</b><ol>${v.read.map(r => `<li>${r}</li>`).join('')}</ol></div>` : ''}`;
  return asDetails ? `<details class="vis" ${open ? 'open' : ''}><summary>📊 ${v.t}</summary>${inner}</details>` : `<div class="vis open"><h5 class="vtitle">📊 看圖學習：${v.t}</h5>${inner}</div>`;
}

/* ───── 進度 ───── */
const doneCount = () => Object.keys(store.d.done).filter(k => store.d.done[k]).length;
function updateProgressUI() {
  const n = doneCount();
  $('#navProgress').textContent = `${n}/9`;
  $('#navProgressBar').style.width = (n / 9 * 100) + '%';
}

/* ───── 共用元件 ───── */
const SIDE = { left: '左翼・規劃與設計', bottom: '底部・實作', right: '右翼・測試與驗證' };
function stageNav(cur) {
  return `<nav class="stage-nav" aria-label="九個階段">${STAGES.map(s => `
    <a href="#/stage/${s.id}" class="sn ${s.color} ${s.id === cur ? 'cur' : ''} ${store.d.done[s.id] ? 'done' : ''}" title="${esc(s.name)}"><b>${s.id}</b><span>${esc(s.name)}</span></a>`).join('')}</nav>`;
}

/* ───── 首頁 ───── */
function pageHome() {
  const pairs = [[1, 9, '對應驗收'], [2, 8, '對應系統'], [3, 7, '對應整合'], [4, 6, '對應單元']];
  const node = s => `<button class="vn ${s.color}" data-stage="${s.id}"><small>STEP ${s.id}</small><b>${esc(s.name)}</b><span>${esc(s.en)}</span></button>`;
  return `
  <section class="hero">
    <div class="hero-in">
      <span class="eyebrow">Software Engineering · 一站式學習地圖</span>
      <h1>軟體工程，<br>從第一階段走到第九階段</h1>
      <p class="lead">一條貫穿「規劃 → 需求 → 架構 → 設計 → 實作 → 單元／整合／系統／驗收測試」的 V 模型學習路線。
      每個名詞都附<b>白話解釋、生活例子、專業說明，以及前因後果</b>；每個階段都有互動實驗與小測驗，並專門說明<b>AI 時代你該注意什麼</b>。</p>
      <div class="cta"><a class="btn" href="#/stage/1">從第 1 階段開始 →</a><a class="btn ghost" href="#/ai">直接看 AI 時代守則</a></div>
      <div class="howto">
        <div><b>① 點虛線名詞</b><span>不懂的詞隨時點開</span></div>
        <div><b>② 切換白話／專業</b><span>兩種視角自由選</span></div>
        <div><b>③ 動手玩實驗</b><span>用手感理解抽象概念</span></div>
        <div><b>④ 做小測驗</b><span>確認真的懂了</span></div>
      </div>
    </div>
  </section>

  <section class="block">
    <h2 class="h2">四層區塊：從看懂概念到會用、會考、會做專案</h2>
    <div class="layers">
      <a class="layer l1" href="#vmodel-go" data-jump="vmodel"><small>區塊 ①</small><b>總覽與 V 模型主舞台</b><p>左翼規劃設計、底部實作、右翼測試驗證，與左移／右移。解決「只會背單章、不知道怎麼串」。</p></a>
      <a class="layer l2" href="#/patterns"><small>區塊 ②</small><b>因果與模式對照區</b><p>五種設計層次 × C1–C5、壞味道對照、改前 vs 改後。解決「不知道該用哪一個」。</p></a>
      <a class="layer l3" href="#/ai"><small>區塊 ③</small><b>AI 時代驗證與治理區</b><p>確定性 vs 機率性、護欄／退路／HITL、記憶／技能／圖譜、CMMI。解決「寫得快之後怎麼守品質」。</p></a>
      <a class="layer l4" href="#/toolkit"><small>區塊 ④</small><b>隨查詞彙與自檢抽屜</b><p>名詞庫、隨機抽題、連連看、專題關卡、PR 審查清單。解決「臨時忘記、漏掉關卡」。</p></a>
    </div>
  </section>

  <section class="block">
    <h2 class="h2">先建立大地圖：為什麼會有「軟體工程」？</h2>
    <div class="story">
      <article><span class="num">1</span><h3>問題：做軟體很容易「做錯」</h3>
        <p><b>白話：</b>程式寫得出來不難，難的是「寫對東西」「改了不會壞」「很多人一起寫不打架」。早期大型專案常常超支、延期、做出來沒人用。</p>
        <p class="pro"><b>專業：</b>1968 年 NATO 會議提出「軟體危機」一詞，軟體工程（Software Engineering）因此成為一門以「系統化、可量化、可重複」方法開發與維護軟體的學科。</p></article>
      <article><span class="num">2</span><h3>第一代解法：{{Waterfall|瀑布式}}</h3>
        <p><b>白話：</b>像蓋房子——需求、設計、施工、驗收，一關做完才進下一關。</p>
        <p class="pro"><b>缺點：</b>測試被放到最後，錯誤太晚才發現。需求一變，整條流程都要重來。</p></article>
      <article><span class="num">3</span><h3>改良：{{V-Model|V 模型}}</h3>
        <p><b>白話：</b>出題時就同時想好批改標準。每一個「設計」的階段，都有一個「驗證」的階段與它成對。</p>
        <p class="pro"><b>重點：</b>需求↔驗收、架構↔整合、細部設計↔單元。這樣測試案例可以在設計當下就開始準備（{{Shift-Left|左移}}）。</p></article>
      <article><span class="num">4</span><h3>今天：縮小的 V ＋ AI</h3>
        <p><b>白話：</b>現在不是做一次大 V，而是每 1～2 週就走完一個小 V；而且 AI 幫你加速「寫」，你更要守好「想」與「驗」。</p>
        <p class="pro"><b>重點：</b>CI/CD 自動化左移、SLO 與監控右移（{{Shift-Right|右移}}），人負責判斷與責任。</p></article>
    </div>
  </section>

  <section class="block" id="vmodel">
    <div class="h-row"><h2 class="h2">互動式 V 模型地圖</h2>
      <div class="legend"><span class="lg blue">左翼：規劃與設計</span><span class="lg green">底部：實作</span><span class="lg rose">右翼：測試與驗證</span></div></div>
    <p class="muted">滑過任一階段，會亮起它在另一側的「對應驗證」。點擊後查看摘要並進入該階段。</p>
    <div class="vwrap"><div class="vbox">
      ${pairs.map(([l, r, lab], i) => `
        <div class="vrow" style="--ind:${i}">
          ${node(STAGES[l - 1])}
          <div class="vlink" data-l="${l}" data-r="${r}"><span>${lab}</span></div>
          ${node(STAGES[r - 1])}
        </div>`).join('')}
      <div class="vrow bottom">${node(STAGES[4])}</div>
    </div></div>
    <div class="vpanel" id="vPanel"></div>
  </section>

  <section class="block">
    <h2 class="h2">為什麼要「左移」？錯誤越晚發現越貴</h2>
    <p class="muted">這是示意曲線（實際倍數因專案而異），重點是趨勢：同一個錯誤，越晚才抓到，代價越大。V 模型與 CI 的目的，就是把「抓錯的時間點」往左推。</p>
    <div class="card" id="costCurve"></div>
  </section>

  <section class="block">
    <h2 class="h2">小遊戲：左邊的設計，對應右邊哪種測試？</h2>
    <p class="muted">先點左邊一項，再點右邊對應的驗證方式。</p>
    <div class="card match" id="matchGame"></div>
  </section>

  <section class="block">
    <h2 class="h2">你的學習路徑</h2>
    <div class="path">${STAGES.map(s => `
      <a class="pcard ${s.color} ${store.d.done[s.id] ? 'done' : ''}" href="#/stage/${s.id}">
        <small>STEP ${s.id}・${SIDE[s.side]}</small><b>${esc(s.name)}</b><p>${esc(s.tagline)}</p>
        <span class="st">${store.d.done[s.id] ? '✓ 已完成' : store.d.quiz[s.id] ? `測驗 ${store.d.quiz[s.id][0]}/${store.d.quiz[s.id][1]}` : '尚未開始'}</span></a>`).join('')}
      <a class="pcard ai" href="#/ai"><small>延伸專章</small><b>AI 時代的軟體工程</b><p>責任分界、四大配套、記憶／技能／知識圖譜、十條守則。</p><span class="st">必讀</span></a>
    </div>
  </section>`;
}
function initHome() {
  const panel = $('#vPanel');
  const showStage = id => {
    $$('.vn').forEach(n => n.classList.toggle('sel', +n.dataset.stage === id));
    const s = STAGES[id - 1];
    panel.innerHTML = `<div class="vp-head"><span class="badge ${s.color}">STEP ${s.id}・${SIDE[s.side]}</span><h3>${esc(s.name)}（${esc(s.en)}）</h3></div>
      <p class="big">${esc(s.tagline)}</p>
      <p class="muted">${esc(s.analogy.title)}：${esc(s.analogy.text)}</p>
      ${s.pair ? `<p>🔗 與 <a href="#/stage/${s.pair}">第 ${s.pair} 階段・${esc(STAGES[s.pair - 1].name)}</a> 成對：${s.id < s.pair ? '你在這裡寫下的規格，將在那裡被驗收。' : '這裡驗證的，正是那個階段寫下的規格。'}</p>` : '<p>🔗 這是 V 的最底部，是「往下分解」轉為「往上驗證」的轉折點。</p>'}
      <a class="btn" href="#/stage/${s.id}">進入第 ${s.id} 階段 →</a>`;
  };
  $$('.vn').forEach(n => {
    n.addEventListener('click', () => showStage(+n.dataset.stage));
    n.addEventListener('mouseenter', () => { const id = +n.dataset.stage; const p = STAGES[id - 1].pair; $$('.vn').forEach(x => x.classList.toggle('pair', +x.dataset.stage === p)); $$('.vlink').forEach(l => l.classList.toggle('hot', +l.dataset.l === id || +l.dataset.r === id)); });
    n.addEventListener('mouseleave', () => { $$('.vn').forEach(x => x.classList.remove('pair')); $$('.vlink').forEach(l => l.classList.remove('hot')); });
  });
  showStage(1);
  renderCostCurve($('#costCurve'));
  initMatch($('#matchGame'));
}
function initMatch(root) {
  const rights = MATCH_PAIRS.map((p, i) => ({ t: p.right, i })).sort(() => Math.random() - .5);
  let sel = null, solved = 0;
  root.innerHTML = `<div class="m-col">${MATCH_PAIRS.map((p, i) => `<button class="m-i" data-side="l" data-i="${i}">${esc(p.left)}</button>`).join('')}</div>
    <div class="m-col">${rights.map(r => `<button class="m-i" data-side="r" data-i="${r.i}">${esc(r.t)}</button>`).join('')}</div>
    <div class="m-msg" id="mMsg">先選左邊一項</div>`;
  root.addEventListener('click', e => {
    const b = e.target.closest('.m-i'); if (!b || b.classList.contains('ok')) return;
    if (b.dataset.side === 'l') { $$('.m-i[data-side="l"]', root).forEach(x => x.classList.remove('pick')); b.classList.add('pick'); sel = b; $('#mMsg').textContent = '再選右邊對應的驗證方式'; return; }
    if (!sel) { $('#mMsg').textContent = '請先選左邊的一項'; return; }
    if (sel.dataset.i === b.dataset.i) {
      sel.classList.remove('pick'); sel.classList.add('ok'); b.classList.add('ok'); solved++; const p = MATCH_PAIRS[+b.dataset.i];
      $('#mMsg').innerHTML = solved === MATCH_PAIRS.length ? '🎉 全部配對成功！記住：左邊每份規格，都決定右邊怎麼驗收。' : `✅ 正確！這是第 ${p.stage} 階段與第 ${STAGES[p.stage - 1].pair} 階段的對應。`; sel = null;
    } else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); $('#mMsg').textContent = '❌ 不太對，再想想：這份規格將由哪一層測試來驗證？'; }
  });
}

/* ───── 階段頁 ───── */
function pageStage(id) {
  const s = STAGES[id - 1]; if (!s) return pageNotFound();
  const prev = STAGES[id - 2], next = STAGES[id];
  const w = WIDGETS[s.widget];
  return `
  ${stageNav(id)}
  <header class="shead ${s.color}">
    <span class="badge ${s.color}">STEP ${s.id} / 9・${SIDE[s.side]}</span>
    <h1>${esc(s.name)} <small>${esc(s.en)}</small></h1>
    <p class="lead">${esc(s.tagline)}</p>
    ${s.pair ? `<p class="pairline">🔗 V 模型對應：<a href="#/stage/${s.pair}">第 ${s.pair} 階段・${esc(STAGES[s.pair - 1].name)}</a></p>` : '<p class="pairline">🔗 V 的最底部：往下分解的終點，往上驗證的起點</p>'}
    <div class="modebar"><span>閱讀視角：</span>
      <div class="seg" id="modeSeg"><button data-m="both">兩者並列</button><button data-m="plain">只看白話</button><button data-m="pro">只看專業</button></div></div>
  </header>

  <section class="sec analogy"><h2>🏠 先用生活來理解：${esc(s.analogy.title)}</h2><p>${rich(s.analogy.text)}</p></section>

  <section class="sec why"><h2>❓ 為什麼需要這個階段？（前因）</h2>${s.whyExists.map(p => `<p>${rich(p)}</p>`).join('')}</section>

  <section class="sec"><h2>📖 它到底是什麼？</h2>
    <div class="cols">
      <div class="col col-plain"><h3>💬 白話版</h3>${s.plain.map(p => `<p>${rich(p)}</p>`).join('')}</div>
      <div class="col col-pro"><h3>📘 專業版</h3>${s.pro.map(p => `<p>${rich(p)}</p>`).join('')}</div>
    </div></section>

  <section class="sec"><h2>🛠️ 實際上怎麼做？（步驟）</h2>
    <ol class="steps">${s.steps.map(st => `<li><b>${esc(st.t)}</b><span>${esc(st.d)}</span></li>`).join('')}</ol>
    <h3 class="sub">📦 這個階段的產出物</h3><div class="tags">${s.outputs.map(o => `<span class="tag">${esc(o)}</span>`).join('')}</div></section>

  <section class="sec example"><h2>🍱 貫穿範例：${esc(s.example.title)}</h2>${rich(s.example.body)}</section>

  ${w ? `<section class="sec lab"><h2>🧪 互動實驗：${esc(w.title.split('：')[0])}</h2><p class="muted">${esc(w.desc)}</p><div class="card" id="widgetRoot"></div></section>` : ''}

  ${(STAGE_VIS[id] || []).length ? `<section class="sec"><h2>📊 圖解：看圖學會這些概念</h2><p class="muted">點開每一項，看真實的範例圖表與逐點解說。</p>${STAGE_VIS[id].map((k, i) => visBlock(k, i === 0)).join('')}</section>` : ''}

  <section class="sec"><h2>⚠️ 常見誤區</h2>
    <div class="pit">${s.pitfalls.map(p => `<div class="pit-i"><div class="no"><b>✗ 常見做法</b>${rich(p.wrong)}</div><div class="yes"><b>✓ 比較好的做法</b>${rich(p.right)}</div></div>`).join('')}</div></section>

  <section class="sec aisec"><h2>🤖 AI 時代，這個階段要特別注意</h2>
    <div class="aigrid">${s.ai.map(a => `<div class="ai-i"><b>${esc(a.t)}</b><p>${rich(a.d)}</p></div>`).join('')}</div>
    <p><a href="#/ai">→ 看完整的「AI 時代的軟體工程」專章</a></p></section>

  <section class="sec humans"><h2>🧠 這一階段：AI 省了什麼？人不能交出去的判斷是什麼？</h2>
    <div class="hgrid"><div class="hs"><h3>🤖 AI 幫你省下</h3><ul>${HUMAN_ROLES[id].saves.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="hk"><h3>🧠 人必須守住</h3><ul>${HUMAN_ROLES[id].keeps.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div></section>

  <section class="sec"><h2>🔑 這個階段的關鍵名詞（點開查看）</h2><div class="tags">${s.terms.map(t => chip(t)).join(' ')}</div></section>

  <section class="sec"><h2>✅ 小測驗</h2><div id="quizRoot"></div></section>

  <section class="finish">
    <button class="btn ${store.d.done[id] ? 'ghost' : ''}" id="doneBtn">${store.d.done[id] ? '✓ 已標記完成（點一下可取消）' : '我學完了，標記完成'}</button>
    <div class="pn">${prev ? `<a href="#/stage/${prev.id}">← 第 ${prev.id} 階段・${esc(prev.name)}</a>` : '<a href="#/">← 回到首頁</a>'}
    ${next ? `<a href="#/stage/${next.id}">第 ${next.id} 階段・${esc(next.name)} →</a>` : '<a href="#/ai">下一站：AI 時代的軟體工程 →</a>'}</div>
  </section>`;
}
function initStage(id) {
  const s = STAGES[id - 1];
  const w = WIDGETS[s.widget]; if (w) w.render($('#widgetRoot'));
  const setMode = m => { store.d.mode = m; store.save(); document.body.dataset.mode = m; $$('#modeSeg button').forEach(b => b.classList.toggle('on', b.dataset.m === m)); };
  $$('#modeSeg button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.m))); setMode(store.d.mode);
  $('#doneBtn').addEventListener('click', e => { store.d.done[id] = !store.d.done[id]; store.save(); updateProgressUI(); e.target.className = 'btn ' + (store.d.done[id] ? 'ghost' : ''); e.target.textContent = store.d.done[id] ? '✓ 已標記完成（點一下可取消）' : '我學完了，標記完成'; $$('.sn')[id - 1].classList.toggle('done', !!store.d.done[id]); });
  // 測驗
  const q = $('#quizRoot'); let right = 0, answered = 0;
  q.innerHTML = s.quiz.map((it, i) => `<div class="qz" data-i="${i}"><p class="qq">Q${i + 1}. ${esc(it.q)}</p>
    <div class="qo">${it.opts.map((o, j) => `<button data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="qf" hidden></div></div>`).join('') + '<div class="qs" id="qs"></div>';
  q.addEventListener('click', e => {
    const b = e.target.closest('.qo button'); if (!b) return; const box = b.closest('.qz'); if (box.dataset.done) return; box.dataset.done = 1;
    const it = s.quiz[+box.dataset.i], j = +b.dataset.j; answered++;
    $$('.qo button', box).forEach((x, k) => { x.disabled = true; if (k === it.a) x.classList.add('good'); });
    if (j === it.a) right++; else b.classList.add('bad');
    const f = $('.qf', box); f.hidden = false; f.innerHTML = (j === it.a ? '✅ 答對了！' : '❌ 答錯了。') + ' ' + esc(it.why);
    if (answered === s.quiz.length) { store.d.quiz[id] = [right, s.quiz.length]; store.save(); $('#qs').innerHTML = `本節成績：<b>${right}/${s.quiz.length}</b> ${right === s.quiz.length ? '🎉 太棒了！' : '— 回頭看看上面的說明再試一次（重新整理頁面可重做）。'}`; }
  });
}

/* ───── AI 時代專章 ───── */
function pageAI() {
  const A = AI_ERA;
  return `
  <header class="shead ai"><span class="badge ai">延伸專章</span><h1>AI 時代的軟體工程 <small>What changes, what doesn't</small></h1>
    <p class="lead">AI 讓「寫程式」變便宜了，但「想清楚、驗證、負責」一點都沒有變便宜。這一章整理：你在九個階段各自要守住什麼。</p></header>

  <section class="sec"><h2>🌊 AI 到底改變了什麼？</h2>${A.intro.map(p => `<p>${rich(p)}</p>`).join('')}
    <div class="shifts">${A.shifts.map(s => `<div class="shift"><span class="from">${esc(s.from)}</span><span class="arr">→</span><span class="to">${esc(s.to)}</span><p>${esc(s.note)}</p></div>`).join('')}</div></section>

  <section class="sec"><h2>🧭 分工：誰負責什麼？</h2>
    <p class="muted">最重要的設計原則：<b>把「機率性」的 AI 與「確定性」的後果隔開。</b></p>
    <div class="roles">
      <div class="role h"><h3>👤 人</h3><ul>${A.roles.human.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="role a"><h3>🤖 AI</h3><ul>${A.roles.ai.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="role c"><h3>⚙️ 確定性程式</h3><ul>${A.roles.code.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    </div></section>

  <section class="sec"><h2>🗺️ 九階段 AI 檢查表</h2>
    <div class="table-wrap"><table class="matrix tall"><thead><tr><th>階段</th><th>AI 可以幫什麼</th><th>人必須守住</th><th>常見陷阱</th></tr></thead><tbody>
    ${A.matrix.map((r, i) => `<tr><th><a href="#/stage/${i + 1}">${esc(r.s)}</a></th><td>${esc(r.help)}</td><td>${esc(r.keep)}</td><td class="trap">${esc(r.trap)}</td></tr>`).join('')}</tbody></table></div></section>

  <section class="sec"><h2>🛡️ AI 四大配套（{{Eval}}・{{Guardrail}}・{{Fallback}}・{{HITL}}）</h2>
    <p class="muted">用兩個例子對照：A＝自助點餐 AI 助理（好食連鎖），B＝課程助教 Agent（自動批改報告）。</p>
    <div class="table-wrap"><table class="matrix tall"><thead><tr><th>配套</th><th>一句話</th><th>A．點餐助理</th><th>B．助教 Agent</th></tr></thead><tbody>
    ${A.four.map(f => `<tr><th>${chip(f.k, f.name)}</th><td>${esc(f.say)}</td><td>${esc(f.a)}</td><td>${esc(f.b)}</td></tr>`).join('')}</tbody></table></div>
    <div class="callout"><b>核心心法：</b>把「確定的事」（算錢、驗權限）交給傳統程式與傳統測試；把「不確定的事」（聽懂意圖、追問）放進 Eval 題庫量化。{{Non-determinism|為什麼不能只用 assert？}}</div></section>

  <section class="sec"><h2>🧠 AI 系統的「新三層」</h2>
    <div class="three">${A.newThree.map(n => `<div class="t3"><h3>${chip(n.k, n.t)}</h3><p class="q">${esc(n.q)}</p><p>${esc(n.a)}</p><p class="tip">💡 ${esc(n.tip)}</p></div>`).join('')}</div>
    <h3 class="sub">四種記憶實作比一比</h3>
    <div class="table-wrap"><table class="matrix tall"><thead><tr><th>實作方式</th><th>怎麼運作</th><th>強項</th><th>弱點</th></tr></thead><tbody>
    ${A.memoryTable.map(m => `<tr><th>${esc(m.n)}</th><td>${esc(m.how)}</td><td>${esc(m.pro)}</td><td>${esc(m.con)}</td></tr>`).join('')}</tbody></table></div></section>

  <section class="sec"><h2>📈 團隊成熟度：{{CMMI}} 與 {{Practitioner}}</h2>
    <div class="ladder">${A.cmmi.map((c, i) => `<div class="rung" style="--w:${40 + i * 15}%"><b>${esc(c.l)}</b><span>${esc(c.p)}</span><em>🤖 ${esc(c.ai)}</em></div>`).join('')}</div>
    <div class="callout warn"><b>⚠️ 小心「跳過 Practitioner」：</b>技能階梯是 Learner → Practitioner → Coach。AI 直接給你答案，看起來像 Practitioner，其實還是 Learner。每項新技能都要有一次「不靠別人、親手做對」的交付紀錄，才算真的過關。也要警惕「成熟度劇場」——文件很漂亮，行為還停在第 1 級。</div></section>

  <section class="sec"><h2>📜 一頁紙：AI 時代開發十條守則</h2>
    <ol class="rules">${A.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ol></section>

  <section class="finish"><div class="pn"><a href="#/stage/9">← 第 9 階段</a><a href="#/glossary">名詞總辭典 →</a></div></section>`;
}

/* ───── 名詞辭典 ───── */
function pageGlossary() {
  const keys = Object.keys(GLOSSARY);
  return `
  <header class="shead"><span class="badge">名詞總辭典</span><h1>${keys.length} 個核心名詞 <small>Glossary</small></h1>
    <p class="lead">每個名詞都有：白話解釋、生活例子、專業解釋，以及「為什麼需要／怎麼做／帶來什麼」。可搜尋、可依類別與階段篩選。</p></header>
  <div class="gl-tools"><input id="glQ" type="search" placeholder="🔍 搜尋名詞或關鍵字（例如：Hexagonal、測試、記憶…）" autocomplete="off">
    <div class="tags" id="glCats">${Object.entries(GLOSSARY_META.cats).map(([k, v]) => `<button class="fchip ${k === 'all' ? 'on' : ''}" data-c="${k}">${v}</button>`).join('')}</div>
    <div class="tags" id="glSt"><span class="muted">階段：</span><button class="fchip on" data-s="0">全部</button>${STAGES.map(s => `<button class="fchip" data-s="${s.id}">${s.id}</button>`).join('')}</div>
    <div class="muted" id="glCount"></div></div>
  <div class="gl-grid" id="glGrid"></div>`;
}
function initGlossary() {
  let q = '', c = 'all', st = 0;
  const grid = $('#glGrid');
  const draw = () => {
    const list = Object.keys(GLOSSARY).filter(k => {
      const g = GLOSSARY[k], m = GLOSSARY_META.map[k] || ['process', []];
      if (c !== 'all' && m[0] !== c) return false;
      if (st && !(m[1] || []).includes(st)) return false;
      return !q || (k + g.zh + g.plain + g.life + g.pro).toLowerCase().includes(q);
    }).sort((a, b) => GLOSSARY[a].zh.localeCompare(GLOSSARY[b].zh, 'zh-Hant'));
    $('#glCount').textContent = `顯示 ${list.length} / ${Object.keys(GLOSSARY).length} 個名詞`;
    grid.innerHTML = list.length ? list.map(k => { const g = GLOSSARY[k], m = GLOSSARY_META.map[k] || ['process', []]; return `<button class="gcard" data-term="${esc(k)}"><small>${GLOSSARY_META.cats[m[0]]}${(m[1] || []).length ? '・第 ' + m[1].join('、') + ' 階段' : ''}${VIS[k] ? '・📊 有圖解' : ''}${store.d.seen[k] ? '・✓ 看過' : ''}</small><b>${esc(g.zh)} ${badgeHTML(k)}</b><span>${esc(g.plain)}</span></button>`; }).join('') : '<p class="muted">找不到符合的名詞。</p>';
  };
  $('#glQ').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); draw(); });
  $('#glCats').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; c = b.dataset.c; $$('#glCats button').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  $('#glSt').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st = +b.dataset.s; $$('#glSt button').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  draw();
}
const pageNotFound = () => `<header class="shead"><h1>找不到這一頁</h1><p><a href="#/">回首頁</a></p></header>`;

/* ───── 路由 ───── */
function route() {
  const h = location.hash.replace(/^#/, '') || '/';
  const view = $('#view'); let html, init, title = '軟體工程學習站';
  const m = h.match(/^\/stage\/(\d)$/);
  if (h === '/') { html = pageHome(); init = initHome; }
  else if (m) { const id = +m[1]; html = pageStage(id); init = () => initStage(id); title = `第 ${id} 階段・${STAGES[id - 1]?.name || ''}｜軟體工程學習站`; }
  else if (h === '/ai') { html = pageAI(); title = 'AI 時代的軟體工程｜軟體工程學習站'; }
  else if (h === '/patterns') { html = pagePatterns(); init = initPatterns; title = '模式對照區｜軟體工程學習站'; }
  else if (h === '/toolkit') { html = pageToolkit(); init = initToolkit; title = '自檢抽屜｜軟體工程學習站'; }
  else if (h === '/glossary') { html = pageGlossary(); init = initGlossary; title = '名詞總辭典｜軟體工程學習站'; }
  else html = pageNotFound();
  view.innerHTML = rich(html); // 讓頁面內容裡的 {{名詞}} 也能生效
  document.title = title; window.scrollTo(0, 0);
  $$('.topnav a').forEach(a => a.classList.toggle('cur', a.getAttribute('href') === '#' + (m ? '/stage/1' : h)));
  init && init(); monoify(view);
  $('#menu').classList.remove('open');
}

/* ───── 啟動 ───── */
document.addEventListener('click', e => {
  const j = e.target.closest('[data-jump]');
  if (j) { e.preventDefault(); const go = () => { const t = document.getElementById(j.dataset.jump); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; if (location.hash !== j.getAttribute('href') && j.getAttribute('href').startsWith('#/')) { location.hash = j.getAttribute('href'); setTimeout(go, 60); } else go(); return; }
  const t = e.target.closest('[data-term]'); if (t) { openTerm(t.dataset.term); return; }
  if (e.target.closest('[data-close]') || e.target.id === 'modal' || e.target.id === 'modalClose') closeTerm();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTerm(); });
function applyTheme(t) {
  const th = t || 'dark';
  document.documentElement.dataset.theme = th; $('#themeBtn').textContent = th === 'dark' ? '☀️' : '🌙';
}
$('#themeBtn').addEventListener('click', () => { const n = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; store.d.theme = n; store.save(); applyTheme(n); });
$('#menuBtn').addEventListener('click', () => $('#menu').classList.toggle('open'));
applyTheme(store.d.theme); document.body.dataset.mode = store.d.mode;
window.addEventListener('hashchange', route);
updateProgressUI(); route();
