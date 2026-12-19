/* 圖解輔助函式：用 HTML/SVG 產生表格、流程、程式碼、循序圖等。
   所有 SVG 的 viewBox 寬度固定 360，手機上也能看清楚。 */
const VIS = {};            // key → { t, body, read:[...] }
const H = {
  tbl(head, rows, o = {}) {
    return `<div class="table-wrap"><table class="matrix tall vt ${o.cls || ''}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r =>
      `<tr class="${r.cls || ''}">${(r.c || r).map((c, i) => i === 0 && o.th !== false ? `<th>${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  },
  code(s, cap) { return `<pre class="code">${esc(s.replace(/^\n/, ''))}</pre>${cap ? `<div class="code-note">${cap}</div>` : ''}`; },
  // 逐行標記：行首 "+ " 綠、"- " 紅、"! " 黃，其餘原樣
  diff(s) {
    return `<pre class="code diff">${s.replace(/^\n/, '').split('\n').map(l => {
      const m = l.match(/^([+\-!]) (.*)$/);
      return m ? `<span class="d${m[1] === '+' ? 'a' : m[1] === '-' ? 'r' : 'w'}">${esc(m[2])}</span>` : `<span>${esc(l)}</span>`;
    }).join('\n')}</pre>`;
  },
  // 垂直流程：[[標題, 說明, 色]]
  flow(items) {
    return `<div class="fl">${items.map((it, i) => `<div class="fl-i ${it[2] || ''}"><b>${it[0]}</b>${it[1] ? `<span>${it[1]}</span>` : ''}</div>${i < items.length - 1 ? '<div class="fl-a">↓</div>' : ''}`).join('')}</div>`;
  },
  loop(items) { // 環狀流程（用橫向 wrap + 回到起點箭頭）
    return `<div class="lp">${items.map(it => `<div class="lp-i ${it[2] || ''}"><b>${it[0]}</b><span>${it[1] || ''}</span></div>`).join('<div class="lp-a">→</div>')}<div class="lp-back">↺ 回到第一步</div></div>`;
  },
  cmp(lt, l, rt, r, lc = 'no', rc = 'yes') {
    return `<div class="cmpv"><div class="${lc}"><h6>${lt}</h6>${l}</div><div class="${rc}"><h6>${rt}</h6>${r}</div></div>`;
  },
  tree(s) { return `<pre class="tree">${esc(s.replace(/^\n/, ''))}</pre>`; },
  note(s) { return `<div class="vnote">${s}</div>`; },
  list(a) { return `<ul class="vlist">${a.map(x => `<li>${x}</li>`).join('')}</ul>`; },
  steps(a) { return `<ol class="vlist">${a.map(x => `<li>${x}</li>`).join('')}</ol>`; },
  card(title, body, cls = '') { return `<div class="vcard ${cls}"><h6>${title}</h6>${body}</div>`; }
};

/* ── SVG ── */
const S = {
  open(w, h) { return `<svg viewBox="0 0 ${w} ${h}" class="dg" role="img"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ahead"/></marker></defs>`; },
  end: '</svg>',
  box(x, y, w, h, lines, c = 'blue') {
    lines = [].concat(lines); const lh = 16, y0 = y + h / 2 - (lines.length - 1) * lh / 2 + 4.5;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" class="n n-${c}"/>` + lines.map((t, i) => `<text x="${x + w / 2}" y="${y0 + i * lh}" text-anchor="middle" class="${i === 0 ? 'tb' : 'ts'}">${t}</text>`).join('');
  },
  // UML 類別方塊：name, attrs[], methods[]
  cls(x, y, w, name, attrs = [], meths = [], c = 'blue') {
    const lh = 15, h1 = 24, h2 = Math.max(attrs.length, 0) * lh + (attrs.length ? 10 : 0), h3 = meths.length * lh + (meths.length ? 10 : 0), h = h1 + h2 + h3;
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="n n-${c}"/>`;
    s += `<text x="${x + w / 2}" y="${y + 16}" text-anchor="middle" class="tb">${name}</text>`;
    if (attrs.length) { s += `<line x1="${x}" y1="${y + h1}" x2="${x + w}" y2="${y + h1}" class="ln"/>` + attrs.map((a, i) => `<text x="${x + 8}" y="${y + h1 + 15 + i * lh}" class="ts mono">${a}</text>`).join(''); }
    if (meths.length) { const yy = y + h1 + h2; s += `<line x1="${x}" y1="${yy}" x2="${x + w}" y2="${yy}" class="ln"/>` + meths.map((a, i) => `<text x="${x + 8}" y="${yy + 15 + i * lh}" class="ts mono">${a}</text>`).join(''); }
    return s;
  },
  arr(x1, y1, x2, y2, label, o = {}) {
    let s = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln ${o.dash ? 'dash' : ''}" ${o.noHead ? '' : 'marker-end="url(#ah)"'}/>`;
    if (label) s += `<text x="${o.lx ?? (x1 + x2) / 2}" y="${o.ly ?? ((y1 + y2) / 2 - 5)}" text-anchor="${o.anchor || 'middle'}" class="lb">${label}</text>`;
    return s;
  },
  txt(x, y, t, cls = 'ts', anchor = 'middle') { return `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${t}</text>`; },
  // 循序圖：actors[], msgs[[from,to,label,isReturn]]
  seq(actors, msgs, W = 360) {
    const n = actors.length, gap = W / n, cx = i => gap * i + gap / 2, top = 8, rowH = 34, H0 = 36;
    const h = top + H0 + msgs.length * rowH + 20;
    let s = S.open(W, h);
    actors.forEach((a, i) => { s += S.box(cx(i) - gap / 2 + 6, top, gap - 12, 26, a, i === 0 ? 'amber' : 'blue') + `<line x1="${cx(i)}" y1="${top + 26}" x2="${cx(i)}" y2="${h - 8}" class="ln dash"/>`; });
    msgs.forEach((m, k) => {
      const y = top + H0 + 12 + k * rowH, x1 = cx(m[0]), x2 = cx(m[1]);
      s += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="ln ${m[3] ? 'dash' : ''}" marker-end="url(#ah)"/>`;
      s += `<text x="${(x1 + x2) / 2}" y="${y - 5}" text-anchor="middle" class="lb">${k + 1}. ${m[2]}</text>`;
    });
    return s + S.end;
  }
};
