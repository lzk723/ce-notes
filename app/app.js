(function () {
  "use strict";

  const C = window.CONTENT;
  // 按关卡摆放顺序重排 C.rules，并自动生成连续序号 01..N（内部 id 保持稳定不破坏关联）
  const stageOrder = new Map(C.stages.map((st, idx) => [st.id, idx]));
  C.rules.sort((a, b) => (stageOrder.get(a.stage) - stageOrder.get(b.stage)));
  C.rules.forEach((r, idx) => {
    r.num = String(idx + 1).padStart(2, "0");
  });

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rule = (id) => C.rules.find((r) => r.id === id);
  const fmtMd = (s) =>
    esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");

  const S = {
    view: "express",
    stageFilter: "ALL",
    ex: 0,
    open: false,
    lang: "cn",
    rd: 0,
    lv: 1,
    rule: C.rules[0].id,
    lkText: "",
    lkActiveRule: null,
    lkActiveHl: 0
  };

  const LK_SAMPLES = [
    "虽然外面下雨了，但我还是让同学帮我把书拿过来一下，不然明天估计用不了。",
    "能不能帮我把这个软件弄好，昨天下载的一直打不开。",
    "要是早点知道这个规律，我本来就不会在这件事上浪费这么多时间了。",
    "因为今天太累了，所以晚饭干脆点个外卖算了，大不了明天自己做。"
  ];

  const KEYS = {
    express: "← → 切换例句　·　空格 显示英文　·　R 随机",
    read: "← → 切换句子　·　↑ ↓ 展开层级　·　R 随机",
    rules: "↑ ↓ 切换规律",
    lookup: "输入想说的中文按回车　·　点击高亮词或规律卡片可联动查看"
  };

  function getFilteredExpressIndices() {
    if (S.stageFilter === "ALL") return C.express.map((_, i) => i);
    return C.express
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => (item.rules || []).some((rid) => (rule(rid) || {}).stage === S.stageFilter))
      .map((x) => x.idx);
  }

  function initFilterSelect() {
    const sel = $("#ex-filter");
    sel.innerHTML =
      `<option value="ALL">全部关卡</option>` +
      C.stages.map((st) => `<option value="${st.id}">${esc(st.name)}</option>`).join("");
    sel.addEventListener("change", () => {
      S.stageFilter = sel.value;
      const list = getFilteredExpressIndices();
      if (list.length && !list.includes(S.ex)) {
        setEx(list[0]);
      }
      renderExpress();
    });
  }

  // ---------- 视图 ----------
  function go(view) {
    S.view = view;
    render();
    window.scrollTo(0, 0);
  }

  function render() {
    $$(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.view === S.view));
    $$(".view").forEach((v) => (v.hidden = v.id !== "view-" + S.view));
    $("main").classList.toggle("wide", S.view === "rules");
    $("#keys").textContent = KEYS[S.view];
    if (S.view === "express") renderExpress();
    if (S.view === "read") renderRead();
    if (S.view === "rules") renderRules();
    if (S.view === "lookup") renderLookup();
    saveHash();
  }

  // ---------- 表达 ----------
  function setEx(i) {
    S.ex = (i + C.express.length) % C.express.length;
    S.open = false;
    S.lang = "cn";
    $("#ex-why").open = false;
  }

  function stepEx(delta) {
    const list = getFilteredExpressIndices();
    if (!list.length) return;
    const pos = Math.max(0, list.indexOf(S.ex));
    const nextPos = (pos + delta + list.length) % list.length;
    setEx(list[nextPos]);
    renderExpress();
    saveHash();
  }

  function randEx() {
    const list = getFilteredExpressIndices();
    if (list.length <= 1) return;
    let pick = S.ex;
    while (pick === S.ex) pick = list[Math.floor(Math.random() * list.length)];
    setEx(pick);
    renderExpress();
    saveHash();
  }

  function renderExpress() {
    const list = getFilteredExpressIndices();
    if (list.length && !list.includes(S.ex)) S.ex = list[0];
    const pos = list.indexOf(S.ex) + 1;

    const it = C.express[S.ex];
    $("#ex-filter").value = S.stageFilter;
    $("#ex-count").textContent = `${pos} / ${list.length}`;
    $("#ex-source").textContent = it.source;
    $("#ex-cn").textContent = it.cn;
    $("#ex-reveal").hidden = S.open;
    $("#ex-reveal-hint").hidden = S.open;
    $("#ex-answer").hidden = !S.open;
    if (!S.open) return;

    $("#ex-en").textContent = it.en;
    $("#ex-spine").textContent = it.spine;
    renderChips(false);

    $("#ex-why-body").innerHTML = `
      <dl class="why">
        <dt>中文</dt><dd>${esc(it.why.cn)}</dd>
        <dt>英文</dt><dd>${esc(it.why.en)}</dd>
        <dt>记住</dt><dd>${esc(it.why.key)}</dd>
        <dt>直译</dt><dd class="wrong-en">${esc(it.trap)}</dd>
      </dl>`;

    $("#ex-rules").innerHTML = it.rules
      .map((id) => {
        const r = rule(id);
        return r ? `<button class="link" data-rule="${id}">${r.num} ${esc(r.short)}</button>` : "";
      })
      .join("");
  }

  function renderChips(animate) {
    const it = C.express[S.ex];
    const track = $("#ex-track");
    const blocks = S.lang === "cn" ? it.cnBlocks : it.enBlocks;

    const before = {};
    if (animate) track.querySelectorAll(".chip").forEach((el) => (before[el.dataset.k] = el.getBoundingClientRect()));

    track.innerHTML = blocks.map((b) => `<button class="chip ${b.r}" data-k="${b.k}">${esc(b.t)}</button>`).join("");
    $("#ex-chip-note").textContent = "点击词块，查看它为什么这样变。";
    $$("#ex-lang button").forEach((b) => b.classList.toggle("active", b.dataset.lang === S.lang));

    const chips = Array.from(track.querySelectorAll(".chip"));
    chips.forEach((el, i) => {
      el.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("sel"));
        el.classList.add("sel");
        $("#ex-chip-note").textContent = blocks[i].n;
      });
    });

    if (!animate) return;
    chips.forEach((el) => {
      const from = before[el.dataset.k];
      const to = el.getBoundingClientRect();
      if (from) {
        el.style.transform = `translate(${from.left - to.left}px, ${from.top - to.top}px)`;
      } else {
        el.style.opacity = "0";
        el.style.transform = "translateY(8px)";
      }
    });
    track.offsetHeight;
    requestAnimationFrame(() => {
      chips.forEach((el) => {
        el.style.transition = "transform .6s cubic-bezier(.2,.8,.2,1), opacity .4s ease";
        el.style.transform = "";
        el.style.opacity = "";
      });
    });
  }

  // ---------- 阅读 ----------
  function setRd(i) {
    S.rd = (i + C.read.length) % C.read.length;
    S.lv = 1;
  }

  function randRd() {
    if (C.read.length <= 1) return;
    let pick = S.rd;
    while (pick === S.rd) pick = Math.floor(Math.random() * C.read.length);
    setRd(pick);
    renderRead();
    saveHash();
  }

  function renderRead() {
    const it = C.read[S.rd];
    $("#rd-count").textContent = `阅读 ${S.rd + 1} / ${C.read.length}`;
    $("#rd-en").innerHTML = it.tokens
      .map((t) => {
        const on = t.lv <= S.lv;
        return `<span class="tok ${on ? "on" : "off"} ${t.r || ""}"${on ? "" : ` data-lv="${t.lv}"`}>${esc(t.t)}</span>`;
      })
      .join(" ");
    $("#rd-steps").innerHTML = it.levels
      .map((L, i) => `<button data-lv="${i + 1}" class="${i + 1 === S.lv ? "active" : ""}">${esc(L.label)}</button>`)
      .join("");
    $("#rd-cn").textContent = it.levels[S.lv - 1].cn;
    $("#rd-tip").textContent = it.tip;
    $("#rd-wrong").textContent = it.misread;
  }

  // ---------- 规律 ----------
  function renderRules() {
    $("#rule-list").innerHTML = C.stages
      .map(
        (st) => `
        <div class="group">
          <div class="group-title">${esc(st.name)}</div>
          ${C.rules
            .filter((r) => r.stage === st.id)
            .map((r) => `<button class="rule-item${r.id === S.rule ? " active" : ""}" data-rule="${r.id}"><span class="num">${r.num}</span>${esc(r.short)}</button>`)
            .join("")}
        </div>`
      )
      .join("");

    const rIdx = C.rules.findIndex((x) => x.id === S.rule);
    const r = C.rules[rIdx] || C.rules[0];
    const prevR = C.rules[(rIdx - 1 + C.rules.length) % C.rules.length];
    const nextR = C.rules[(rIdx + 1) % C.rules.length];
    const st = C.stages.find((s) => s.id === r.stage);
    const linked = C.express.map((e, i) => ({ e, i })).filter((x) => x.e.rules.includes(r.id));
    const exList = r.examples || [];

    const tableHtml = r.table
      ? `<section class="block">
          <h3>核心对比</h3>
          <div class="table-wrap">
            <table class="rule-table">
              <thead><tr>${r.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
              <tbody>${r.table.rows
                .map((row) => `<tr>${row.map((cell) => `<td>${fmtMd(cell)}</td>`).join("")}</tr>`)
                .join("")}</tbody>
            </table>
          </div>
          ${r.table.summary ? `<p class="table-summary">${fmtMd(r.table.summary)}</p>` : ""}
        </section>`
      : "";

    const readingHtml = r.reading
      ? `<section class="block">
          <h3>阅读时怎么反推</h3>
          <p>${fmtMd(r.reading.rule)}</p>
          <div class="read-box">
            <p class="read-box-en">${fmtMd(r.reading.en)}</p>
            <p class="read-box-cn">${esc(r.reading.cn)}</p>
          </div>
        </section>`
      : "";

    const rememberHtml =
      r.remember && r.remember.length
        ? `<section class="block">
            <h3>记住</h3>
            <ul class="remember-list">${r.remember.map((item) => `<li>${fmtMd(item)}</li>`).join("")}</ul>
          </section>`
        : "";

    $("#rule-detail").innerHTML = `
      <p class="rule-stage">${esc(st.name)} · ${r.num}</p>
      <h1 class="rule-title">${esc(r.short)}</h1>
      <p class="spine">${fmtMd(r.spine)}</p>
      <section class="block"><h3>为什么</h3><p>${fmtMd(r.why)}</p></section>
      ${tableHtml}
      <section class="block">
        <h3>你的原话实例（${exList.length} 例）</h3>
        <div class="ex-list">
          ${exList
            .map(
              (x, idx) => `
            <div class="ex-card">
              <span class="ex-idx">${String(idx + 1).padStart(2, "0")}</span>
              <div class="ex-body">
                <p class="ex-cn">${esc(x.cn)}</p>
                <p class="ex-en">${fmtMd(x.en)}</p>
                ${x.note ? `<p class="ex-note">${fmtMd(x.note)}</p>` : ""}
              </div>
            </div>`
            )
            .join("")}
        </div>
      </section>
      ${readingHtml}
      ${rememberHtml}
      ${
        linked.length
          ? `<section class="block"><h3>去表达页拆词块练习</h3>${linked
              .map((x) => `<button class="practice" data-ex="${x.i}">${esc(x.e.cn)}<span>→</span></button>`)
              .join("")}</section>`
          : ""
      }
      <div class="rule-nav">
        <button data-rule="${prevR.id}">← ${prevR.num} ${esc(prevR.short)}</button>
        <button data-rule="${nextR.id}">${nextR.num} ${esc(nextR.short)} →</button>
      </div>`;
  }

  function stepRule(d) {
    const i = C.rules.findIndex((r) => r.id === S.rule);
    S.rule = C.rules[(i + d + C.rules.length) % C.rules.length].id;
    renderRules();
    saveHash();
    window.scrollTo(0, 0);
  }

  // ---------- 查句：实时检索规律库与个人例句库 ----------
  function autoResizeLookup() {
    const ta = $("#lk-input");
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.max(56, Math.min(ta.scrollHeight, 220)) + "px";
  }

  function highlightSharedTerms(cn, terms) {
    let html = esc(cn);
    if (!terms || !terms.length) return html;
    const uniq = Array.from(new Set(terms.filter((t) => t && t.length >= 2))).sort((a, b) => b.length - a.length);
    for (const t of uniq.slice(0, 4)) {
      const safeT = esc(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      html = html.replace(new RegExp(safeT, "g"), `<span class="lk-kw">$&</span>`);
    }
    return html;
  }

  function renderAnnotatedSentence(text, highlights, activeRuleId, activeHlIdx) {
    if (!highlights.length) return esc(text);
    let out = "";
    let cursor = 0;
    highlights.forEach((h, idx) => {
      if (h.start > cursor) out += esc(text.slice(cursor, h.start));
      const isActive = activeRuleId ? h.ruleId === activeRuleId : idx === activeHlIdx;
      out += `<button type="button" class="hl${isActive ? " active" : ""}" data-hl-idx="${idx}" data-hl-rule="${h.ruleId}">${esc(
        text.slice(h.start, h.end)
      )}</button>`;
      cursor = h.end;
    });
    if (cursor < text.length) out += esc(text.slice(cursor));
    return out;
  }

  function runLookup(text) {
    S.lkText = String(text || "").trim();
    S.lkActiveRule = null;
    S.lkActiveHl = 0;
    renderLookup();
    saveHash();
  }

  function renderLookup() {
    const ta = $("#lk-input");
    if (ta && ta.value !== S.lkText) ta.value = S.lkText;
    autoResizeLookup();
    $("#lk-clear").hidden = !S.lkText;

    $("#lk-samples").innerHTML =
      `<span class="lk-samples-label">试一句：</span>` +
      LK_SAMPLES.map((s, i) => `<button type="button" class="lk-sample-btn" data-lk-sample="${i}">${esc(s.slice(0, 14))}…</button>`).join("");

    const resBox = $("#lk-result");
    if (!S.lkText) {
      resBox.hidden = true;
      resBox.innerHTML = "";
      return;
    }

    const res = window.SentenceMatcher.analyze(S.lkText);
    resBox.hidden = false;

    const activeHl = res.highlights[S.lkActiveHl] || res.highlights.find((h) => h.ruleId === S.lkActiveRule) || res.highlights[0] || null;
    const focusRuleId = S.lkActiveRule || (activeHl ? activeHl.ruleId : null);
    const activeRuleObj = activeHl ? rule(activeHl.ruleId) : null;

    // 1. 标注后的原句 + 当前选中高亮词提示
    const annotatedHtml = `
      <section class="block">
        <h3>句中值得注意的词${res.highlights.length ? `（点词看提醒）` : ""}</h3>
        <div class="lk-annotated">${renderAnnotatedSentence(res.text, res.highlights, S.lkActiveRule, S.lkActiveHl)}</div>
        ${
          activeHl && activeRuleObj
            ? `<div class="lk-hl-tip">
                <div class="lk-hl-tip-head">
                  <span class="lk-hl-badge">${activeRuleObj.num} ${esc(activeRuleObj.short)}</span>
                  <button type="button" class="link" data-rule="${activeRuleObj.id}">看完整规律 →</button>
                </div>
                <p><span class="lk-hl-phrase">「${esc(activeHl.displayPhrase || activeHl.phrase)}」</span>${esc(activeHl.tip)}</p>
              </div>`
            : `<p class="hint">这句话没有踩中明显的中文特殊句式陷阱，可按「主谓宾 + 时态 + 冠词」直接组织英文。</p>`
        }
      </section>`;

    // 2. 命中的核心规律列表（前 4 条直接展开，其余收纳在可一键展开的折叠区，让相似原话立刻进入视野）
    const renderRuleCard = (mr) => {
      const r = mr.rule;
      const isAct = focusRuleId === r.id;
      return `
        <div class="lk-rule-card${isAct ? " active" : ""}" data-lk-focus-rule="${r.id}">
          <div class="lk-rule-head">
            <span class="lk-rule-name"><span class="lk-rule-num">${r.num}</span>${esc(r.short)}</span>
            <button type="button" class="link" data-rule="${r.id}">完整规律 →</button>
          </div>
          <div class="lk-triggers">${mr.triggers.map((t) => `<span class="lk-trig">${esc(t)}</span>`).join("")}</div>
          <p class="lk-rule-tip">${esc(mr.tips[0])}</p>
          <p class="lk-rule-spine">主线：${esc(r.spine)}</p>
        </div>`;
    };
    const primaryRules = res.matchedRules.slice(0, 4);
    const extraRules = res.matchedRules.slice(4);
    const extraOpen = extraRules.some((mr) => mr.rule.id === focusRuleId);

    const rulesHtml = res.matchedRules.length
      ? `<section class="block">
          <h3>对应的核心规律（${res.matchedRules.length} 条）</h3>
          <div class="lk-rule-list">${primaryRules.map(renderRuleCard).join("")}</div>
          ${
            extraRules.length
              ? `<details class="fold lk-more-rules"${extraOpen ? " open" : ""}>
                  <summary>展开其余 ${extraRules.length} 条相关规律</summary>
                  <div class="lk-rule-list">${extraRules.map(renderRuleCard).join("")}</div>
                </details>`
              : ""
          }
        </section>`
      : `<section class="block">
          <h3>对应的核心规律</h3>
          <div class="lk-empty">这句话结构比较直接，没触发高危中文句型。说英文前顺手过三道基础安检即可：<strong>① 有没有漏主语 / 宾语 it</strong>，<strong>② 可数单数名词有没有加 a / the</strong>，<strong>③ 时态是过去翻篇（did）还是影响当下（have done）</strong>。</div>
        </section>`;

    // 3. 个人语料库相似原话对照
    const examplesHtml = res.matchedExamples.length
      ? `<section class="block">
          <h3>你的语料库相似原话（${res.matchedExamples.length} 条）</h3>
          <div class="ex-list">
            ${res.matchedExamples
              .map((ex, idx) => {
                const tags = (ex.sharedRuleIds || [])
                  .map((rid) => {
                    const r = rule(rid);
                    return r ? `<button type="button" class="lk-ex-tag" data-rule="${r.id}">${r.num} ${esc(r.short)}</button>` : "";
                  })
                  .join("");
                const drillBtn =
                  ex.expressIdx !== null && ex.expressIdx !== undefined
                    ? `<button type="button" class="link" data-ex="${ex.expressIdx}">去拆词块 →</button>`
                    : "";
                return `
                  <div class="ex-card">
                    <span class="ex-idx">${String(idx + 1).padStart(2, "0")}</span>
                    <div class="ex-body">
                      <div class="lk-ex-meta"><span class="lk-ex-tags">${tags}</span>${drillBtn}</div>
                      <p class="ex-cn">${highlightSharedTerms(ex.cn, ex.sharedTerms)}</p>
                      <p class="ex-en">${fmtMd(ex.en)}</p>
                      ${ex.note ? `<p class="ex-note">${fmtMd(ex.note)}</p>` : ""}
                    </div>
                  </div>`;
              })
              .join("")}
          </div>
        </section>`
      : "";

    resBox.innerHTML = annotatedHtml + rulesHtml + examplesHtml;
  }

  // ---------- 网址记住位置 ----------
  function saveHash() {
    let h = S.view;
    if (S.view === "express") h += "/" + (S.ex + 1) + (S.open ? (S.lang === "en" ? "/en" : "/open") : "");
    if (S.view === "read") h += "/" + (S.rd + 1) + "/" + S.lv;
    if (S.view === "rules") h += "/" + S.rule;
    if (S.view === "lookup" && S.lkText) h += "/" + encodeURIComponent(S.lkText);
    try { history.replaceState(null, "", "#" + h); } catch (_) {}
  }

  function loadHash() {
    const raw = location.hash.slice(1);
    const slash = raw.indexOf("/");
    const head = slash === -1 ? raw : raw.slice(0, slash);
    const rest = slash === -1 ? "" : raw.slice(slash + 1);
    if (!["express", "read", "rules", "lookup"].includes(head)) return;
    S.view = head;
    if (head === "lookup") {
      if (rest) {
        try { S.lkText = decodeURIComponent(rest); } catch (_) { S.lkText = rest; }
      }
      return;
    }
    const p = decodeURIComponent(raw).split("/");
    if (p[0] === "express") {
      const i = +p[1] - 1;
      if (C.express[i]) S.ex = i;
      if (p[2]) { S.open = true; if (p[2] === "en") S.lang = "en"; }
    }
    if (p[0] === "read") {
      const i = +p[1] - 1;
      if (C.read[i]) S.rd = i;
      const lv = +p[2];
      if (lv >= 1 && lv <= C.read[S.rd].levels.length) S.lv = lv;
    }
    if (p[0] === "rules" && rule(p[1])) S.rule = p[1];
  }

  // ---------- 事件 ----------
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-view],[data-rule],[data-ex],[data-lang],[data-lv],[data-lk-sample],[data-hl-idx],[data-lk-focus-rule]");
    if (!t) return;
    const d = t.dataset;
    if (d.view) go(d.view);
    else if (d.rule) { S.rule = d.rule; go("rules"); }
    else if (d.ex !== undefined) { S.stageFilter = "ALL"; setEx(+d.ex); go("express"); }
    else if (d.lang) { if (S.lang !== d.lang) { S.lang = d.lang; renderChips(true); saveHash(); } }
    else if (d.lv) { S.lv = +d.lv; renderRead(); saveHash(); }
    else if (d.lkSample !== undefined) { runLookup(LK_SAMPLES[+d.lkSample] || ""); }
    else if (d.hlIdx !== undefined) {
      S.lkActiveHl = +d.hlIdx;
      S.lkActiveRule = d.hlRule || null;
      renderLookup();
    } else if (d.lkFocusRule) {
      S.lkActiveRule = d.lkFocusRule;
      const res = window.SentenceMatcher.analyze(S.lkText);
      const foundIdx = res.highlights.findIndex((h) => h.ruleId === d.lkFocusRule);
      if (foundIdx >= 0) S.lkActiveHl = foundIdx;
      renderLookup();
    }
  });

  $("#lk-go").addEventListener("click", () => runLookup($("#lk-input").value));
  $("#lk-clear").addEventListener("click", () => {
    runLookup("");
    $("#lk-input").focus();
  });
  $("#lk-input").addEventListener("input", () => {
    autoResizeLookup();
    $("#lk-clear").hidden = !$("#lk-input").value.trim();
  });
  $("#lk-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      runLookup($("#lk-input").value);
    }
  });

  $("#ex-prev").addEventListener("click", () => stepEx(-1));
  $("#ex-next").addEventListener("click", () => stepEx(1));
  $("#ex-rand").addEventListener("click", () => randEx());
  $("#ex-reveal").addEventListener("click", () => { S.open = true; renderExpress(); saveHash(); });

  $("#rd-prev").addEventListener("click", () => { setRd(S.rd - 1); renderRead(); saveHash(); });
  $("#rd-next").addEventListener("click", () => { setRd(S.rd + 1); renderRead(); saveHash(); });
  $("#rd-rand").addEventListener("click", () => randRd());

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target && e.target.closest && e.target.closest("input,textarea,select")) return;
    const k = e.key;
    if (S.view === "express") {
      if (k === "ArrowRight") stepEx(1);
      else if (k === "ArrowLeft") stepEx(-1);
      else if (k === "r" || k === "R") randEx();
      else if ((k === " " || k === "Enter") && !S.open) { e.preventDefault(); S.open = true; renderExpress(); saveHash(); }
    } else if (S.view === "read") {
      const max = C.read[S.rd].levels.length;
      if (k === "ArrowRight") { setRd(S.rd + 1); renderRead(); saveHash(); }
      else if (k === "ArrowLeft") { setRd(S.rd - 1); renderRead(); saveHash(); }
      else if (k === "r" || k === "R") randRd();
      else if (k === "ArrowDown" && S.lv < max) { e.preventDefault(); S.lv++; renderRead(); saveHash(); }
      else if (k === "ArrowUp" && S.lv > 1) { e.preventDefault(); S.lv--; renderRead(); saveHash(); }
    } else if (S.view === "rules") {
      if (k === "ArrowDown") { e.preventDefault(); stepRule(1); }
      else if (k === "ArrowUp") { e.preventDefault(); stepRule(-1); }
    }
  });

  initFilterSelect();
  loadHash();
  render();
})();
