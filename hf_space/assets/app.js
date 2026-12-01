// Research Desk: lists the qualitative notes in data/reports.json and the earnings and sector reports in the
// Equity Research repository's public index, and shows one in a reader (?note=<id> opens it directly).
// Static page: it reads published files and calls no model, data or broker service.
(function () {
  "use strict";
  var root = document.documentElement;
  // section: which list shows. A link ending in #equity (used by other Lévy Quant pages) opens the reports.
  var state = {
    reports: [],
    equity: [],
    equityFailed: false,
    section: window.location.hash === "#equity" ? "equity" : "all",
    ticker: "all",
    model: "all",
    q: "",
    tq: "",
    pendingNote: null,
    current: null,
  };

  // The Equity Research index and its reports are read from this one public repository only.
  var EQ_INDEX = "https://raw.githubusercontent.com/Rexmiao/equity-research/main/docs/research/index.json";
  var EQ_BLOB = "https://github.com/Rexmiao/equity-research/blob/main/";
  var EQ_RAW = "https://raw.githubusercontent.com/Rexmiao/equity-research/main/";

  // Notes that open in the reader by link only (?note=<id>) and are not in either list, such as a worked
  // example for the stock-signal skill page. Empty until the author approves a specific run for publication.
  // Shape: { id, source: "skill", ticker, kind, date, title_en, title_zh, status: "model", model, path, path_en }.
  var EXTRAS = [
    // Approved for publication by the author on 2026-11-29 as an unverified model opinion.
    {
      id: "stock-signal-nvda-2026-11-29",
      source: "skill",
      ticker: "NVDA",
      kind: "snapshot",
      date: "2026-11-29",
      title_en: "NVDA: Four-Factor Model View Versus SPY (stock-signal Example)",
      title_zh: "NVDA：四因子模型相对 SPY 的观点（stock-signal 示例）",
      status: "model",
      model: "claude-opus-5-5",
      path: "stock-signal/examples/2026-11-29_NVDA_view.md",
      path_en: "stock-signal/examples/2026-11-29_NVDA_view.en.md",
    },
  ];

  // ---- language and theme (same keys as levyquant.ai) ----
  function store(kind, key, value) {
    try {
      var s = kind === "session" ? window.sessionStorage : window.localStorage;
      if (value === undefined) return s.getItem(key);
      s.setItem(key, value);
    } catch (e) {
      /* storage may be blocked; the page works without it */
    }
    return null;
  }

  function setLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    // Both language switches are sliders: the thumb sits under the language in use.
    ["lang-btn", "reader-lang"].forEach(function (id) {
      var sw = document.getElementById(id);
      if (sw) sw.setAttribute("aria-checked", String(lang === "en"));
    });
    document.title = lang === "zh" ? "研究台 · Lévy Quant" : "Research Desk · Lévy Quant";
    var box = document.getElementById("search");
    if (box) {
      box.placeholder = lang === "zh" ? "搜索标的、标题或正文，例如 NVDA、HBM、毛利率" : "Search tickers, titles or text, e.g. NVDA, HBM, gross margin";
      box.setAttribute("aria-label", lang === "zh" ? "搜索笔记和报告" : "Search notes and reports");
    }
    render();
    // An open note follows the language: its title and text are loaded again.
    var dialog = document.getElementById("reader");
    if (dialog && dialog.open && state.current) openReader(state.current);
  }

  function initControls() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    var note = params.get("note");
    if (note && /^[a-z0-9][a-z0-9-]{0,80}$/.test(note)) state.pendingNote = note;
    var box = document.getElementById("search");
    var timer = null;
    function setQuery(value) {
      state.q = String(value).slice(0, 80).trim();
      if (state.q) loadBodies();
      render();
    }
    box.addEventListener("input", function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        setQuery(box.value);
      }, 150);
    });
    document.getElementById("search-form").addEventListener("submit", function (e) {
      e.preventDefault();
      setQuery(box.value);
    });
    var query = params.get("q");
    if (query) {
      box.value = query.slice(0, 80);
      state.q = box.value.trim();
    }
    // English by default on every new visit. A choice of Chinese lasts for this tab's visit only
    // (sessionStorage); the permanent key older versions wrote is removed.
    try {
      window.localStorage.removeItem("lq-lang");
    } catch (e) {
      /* storage may be blocked */
    }
    var lang = q === "zh" || q === "en" ? q : store("session", "lq-lang") || "en";
    if (q === "zh" || q === "en") store("session", "lq-lang", q);
    setLang(lang === "zh" ? "zh" : "en");
    if (store("session", "lq-theme") === "light") root.setAttribute("data-theme", "light");
    document.getElementById("lang-btn").addEventListener("click", function () {
      var next = root.getAttribute("data-lang") === "zh" ? "en" : "zh";
      store("session", "lq-lang", next);
      setLang(next);
      // Keep the address in step, so a copied link opens in the language being read.
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", next);
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (e) {
        /* the address is a convenience */
      }
    });
    document.getElementById("theme-btn").addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      store("session", "lq-theme", next);
    });
  }

  // ---- helpers ----
  function zh() {
    return root.getAttribute("data-lang") === "zh";
  }
  function t(en, cn) {
    return zh() ? cn : en;
  }
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function compact(n) {
    if (typeof n !== "number") return "–";
    return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n);
  }
  var KINDS = { snapshot: ["Snapshot", "速览"], earnings: ["Earnings", "财报"], sector: ["Sector", "行业"], macro: ["Macro", "宏观"] };
  function kindLabel(k) {
    var pair = KINDS[k] || [k, k];
    return zh() ? pair[1] : pair[0];
  }
  function statusLabel(s) {
    if (s === "reviewed") return t("Reviewed", "已复核");
    if (s === "checked") return t("Checked, Awaiting Approval", "已核对，待确认");
    if (s === "published") return t("Published", "已发布");
    return t("Sample", "样稿");
  }
  var BANNERS = {
    sample: ["Unreviewed sample: this text is the model's output as written and has not been checked against its sources.", "未复核样稿：以下是模型的原始输出，没有对照出处核对过。"],
    checked: ["Checked against sources, awaiting the author's approval. See the checking scope at the end of the note.", "已对照出处核对，等待作者确认。核对范围见文末。"],
    model: ["Unverified model opinion: an example run of the stock-signal skill. It has not been through this site's review. Not investment advice.", "未经验证的模型观点：这是 stock-signal 技能的一次示例运行，没有经过本站的复核流程。不构成投资建议。"],
  };

  // ---- Equity Research entries ----
  // An entry is used only when it is published and its file is a Markdown file in the Equity Research repository.
  function equityEntry(e) {
    if (!e || e.status !== "published" || typeof e.url !== "string" || e.url.indexOf(EQ_BLOB) !== 0) return null;
    var path = e.url.slice(EQ_BLOB.length);
    if (!/^[A-Za-z0-9._\/-]+\.md$/.test(path) || path.indexOf("..") >= 0) return null;
    if (!/^[a-z0-9][a-z0-9-]{0,80}$/.test(String(e.id))) return null;
    var pathEn = null;
    if (typeof e.url_en === "string" && e.url_en.indexOf(EQ_BLOB) === 0) {
      var p = e.url_en.slice(EQ_BLOB.length);
      if (/^[A-Za-z0-9._\/-]+\.md$/.test(p) && p.indexOf("..") < 0) pathEn = EQ_RAW + p;
    }
    var cov = /^coverage\/([A-Z0-9.]{1,8})\//.exec(path);
    var sec = /^sectors\/([a-z0-9-]{1,24})\//.exec(path);
    return {
      id: e.id,
      source: "equity",
      ticker: cov ? cov[1] : sec ? sec[1].toUpperCase() : "—",
      kind: cov ? "earnings" : "sector",
      date: String(e.date || ""),
      title_zh: String(e.title_zh || e.title_en || e.id),
      title_en: String(e.title_en || e.title_zh || e.id),
      summary_zh: String(e.summary_zh || ""),
      summary_en: String(e.summary_en || ""),
      status: "published",
      language: "zh",
      path: EQ_RAW + path,
      path_en: pathEn,
      github: e.url,
      github_en: pathEn ? e.url_en : null,
    };
  }

  // ---- search: runs in the browser over the ticker, titles, summaries and the text of each note ----
  var bodies = {}; // id -> text of the note in every language it has, loaded on the first search
  var bodiesAsked = {};
  function loadBodies() {
    state.reports.concat(state.equity).forEach(function (r) {
      if (bodiesAsked[r.id]) return;
      bodiesAsked[r.id] = true;
      [r.path, r.path_en].filter(Boolean).forEach(function (path) {
        fetch(path)
          .then(function (res) {
            return res.ok ? res.text() : "";
          })
          .then(function (text) {
            bodies[r.id] = (bodies[r.id] || "") + "\n" + text;
            if (state.q) render();
          })
          .catch(function () {
            /* a note that cannot be read is still found by its title and summary */
          });
      });
    });
  }
  function terms() {
    return state.q.toLowerCase().split(/\s+/).filter(Boolean);
  }
  function headText(r) {
    return [r.ticker, r.title_zh, r.title_en, r.summary_zh, r.summary_en, r.model || "", r.date].join("\n").toLowerCase();
  }
  function matches(r) {
    var list = terms();
    if (!list.length) return true;
    var hay = headText(r) + "\n" + (bodies[r.id] || "").toLowerCase();
    return list.every(function (term) {
      return hay.indexOf(term) >= 0;
    });
  }
  // A short excerpt around the first term that is found only in the text of the note.
  function excerpt(r) {
    var list = terms();
    var body = bodies[r.id];
    if (!list.length || !body) return null;
    var head = headText(r);
    var lower = body.toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (head.indexOf(list[i]) >= 0) continue;
      var at = lower.indexOf(list[i]);
      if (at < 0) continue;
      var from = Math.max(0, at - 40);
      var to = Math.min(body.length, at + list[i].length + 60);
      return (from > 0 ? "…" : "") + body.slice(from, to).replace(/[#*|`>\[\]]/g, " ").replace(/\s+/g, " ").trim() + (to < body.length ? "…" : "");
    }
    return null;
  }

  // ---- lists ----
  function byFilter(list, useModel) {
    return list.filter(function (r) {
      return (state.ticker === "all" || r.ticker === state.ticker) && (!useModel || state.model === "all" || r.model === state.model) && matches(r);
    });
  }

  function chipGroup(label, key, values) {
    var group = el("div", "filter-group");
    group.appendChild(el("span", "", label));
    ["all"].concat(values).forEach(function (v) {
      var b = el("button", "chip", v === "all" ? t("All", "全部") : v);
      b.type = "button";
      b.setAttribute("aria-pressed", String(state[key] === v));
      b.addEventListener("click", function () {
        state[key] = v;
        render();
      });
      group.appendChild(b);
    });
    return group;
  }

  // ---- ticker picker: type to find a ticker or sector; the list shows how many notes each has ----
  var PICKER_ROWS = 8;
  function tickerItems() {
    var map = {};
    state.reports.concat(state.equity).forEach(function (r) {
      if (!r.ticker || r.ticker === "—") return;
      var item = map[r.ticker] || (map[r.ticker] = { name: r.ticker, count: 0, sector: true });
      item.count += 1;
      // A name is a sector only when every note under it is a sector report.
      if (r.kind !== "sector") item.sector = false;
    });
    return Object.keys(map)
      .map(function (k) {
        return map[k];
      })
      .sort(function (a, b) {
        return b.count - a.count || (a.name < b.name ? -1 : 1);
      });
  }

  function renderTickerPicker() {
    var box = document.getElementById("ticker-picker");
    if (!box) return;
    if (!box.firstChild) {
      var label = el("label", "picker-label");
      label.setAttribute("for", "ticker-search");
      var input = el("input", "picker-input");
      input.type = "search";
      input.id = "ticker-search";
      input.maxLength = 12;
      input.autocomplete = "off";
      input.spellcheck = false;
      input.addEventListener("input", function () {
        state.tq = input.value.trim().toUpperCase();
        renderTickerPicker();
      });
      input.addEventListener("keydown", function (e) {
        // Enter picks the only or the exact match.
        if (e.key !== "Enter") return;
        e.preventDefault();
        var found = tickerItems().filter(function (it) {
          return it.name.indexOf(state.tq) >= 0;
        });
        var exact = found.filter(function (it) {
          return it.name === state.tq;
        })[0];
        var pick = exact || (found.length === 1 ? found[0] : null);
        if (pick) {
          state.ticker = pick.name;
          render();
        }
      });
      box.appendChild(label);
      box.appendChild(input);
      box.appendChild(el("div", "picker-current"));
      box.appendChild(el("ul", "picker-list"));
      box.appendChild(el("p", "picker-more"));
    }
    var all = tickerItems();
    box.querySelector(".picker-label").textContent = t("Ticker, sector or topic", "标的、行业或主题");
    box.querySelector(".picker-input").placeholder = t("Type to find, e.g. NVDA", "输入查找，例如 NVDA");

    var current = box.querySelector(".picker-current");
    current.replaceChildren();
    if (state.ticker !== "all") {
      current.appendChild(el("span", "picker-chosen", state.ticker));
      var clear = el("button", "picker-clear", t("Show all", "显示全部"));
      clear.type = "button";
      clear.addEventListener("click", function () {
        state.ticker = "all";
        render();
      });
      current.appendChild(clear);
    }

    var q = state.tq || "";
    var found = all.filter(function (it) {
      return it.name.indexOf(q) >= 0;
    });
    var list = box.querySelector(".picker-list");
    list.replaceChildren.apply(
      list,
      found.map(function (it) {
        var li = el("li");
        var b = el("button", "picker-item");
        b.type = "button";
        b.setAttribute("aria-pressed", String(state.ticker === it.name));
        b.appendChild(el("span", "picker-name", it.name));
        if (it.sector) b.appendChild(el("span", "picker-kind", t("sector", "行业")));
        b.appendChild(el("span", "picker-count", String(it.count)));
        b.addEventListener("click", function () {
          state.ticker = state.ticker === it.name ? "all" : it.name;
          render();
        });
        li.appendChild(b);
        return li;
      }),
    );
    var more = box.querySelector(".picker-more");
    // The whole list is there to scroll through; the line below says how many it holds.
    list.classList.toggle("scrolls", found.length > PICKER_ROWS);
    if (!found.length) more.textContent = t("No ticker or sector matches “" + q + "”.", "没有匹配“" + q + "”的标的或行业。");
    else if (q) more.textContent = t(found.length + " of " + all.length + " match.", "匹配 " + found.length + " / " + all.length + " 个。");
    else more.textContent = t(all.length + " in total, most notes first." + (found.length > PICKER_ROWS ? " Scroll for more." : ""), "共 " + all.length + " 个，按笔记数排序。" + (found.length > PICKER_ROWS ? "可向下滚动。" : ""));
  }

  function uniq(list, key) {
    var out = [];
    list.forEach(function (r) {
      if (r[key] && out.indexOf(r[key]) < 0) out.push(r[key]);
    });
    return out.sort();
  }

  function metric(label, value) {
    var box = el("div", "metric");
    box.appendChild(el("dt", "", label));
    box.appendChild(el("dd", "", value));
    return box;
  }

  function card(r) {
    var node = el("article", "note");
    var top = el("div", "note-top");
    top.appendChild(el("div", "ticker", r.ticker));
    var head = el("div", "note-head");
    head.appendChild(el("h3", "", zh() ? r.title_zh : r.title_en));
    head.appendChild(el("p", "meta", r.date + " · " + kindLabel(r.kind) + " · " + (r.path_en ? t("English and Chinese", "中英文") : t("Chinese only", "仅中文"))));
    top.appendChild(head);
    top.appendChild(el("span", "pill " + (r.status === "published" ? "reviewed" : r.status), statusLabel(r.status)));
    node.appendChild(top);
    node.appendChild(el("p", "note-summary", zh() ? r.summary_zh : r.summary_en));
    var found = excerpt(r);
    if (found) {
      var hit = el("p", "note-hit");
      hit.appendChild(el("span", "", t("In the text: ", "正文中：")));
      hit.appendChild(document.createTextNode(found));
      node.appendChild(hit);
    }
    if (r.source !== "equity") {
      var metrics = el("dl", "metrics");
      metrics.appendChild(metric(t("Model", "模型"), r.model));
      metrics.appendChild(metric(t("Data", "数据"), r.data));
      metrics.appendChild(metric(t("Sources", "出处"), String(r.sources)));
      metrics.appendChild(metric(t("Run", "运行"), typeof r.seconds === "number" ? r.seconds + "s · " + compact(r.tokens_in) + " in" : t("not recorded", "未记录")));
      node.appendChild(metrics);
    }
    var actions = el("div", "note-actions");
    var open = el("button", "", r.source === "equity" ? t("Read Report", "阅读报告") : t("Read Note", "阅读全文"));
    open.type = "button";
    open.addEventListener("click", function () {
      openReader(r);
    });
    actions.appendChild(open);
    node.appendChild(actions);
    return node;
  }

  function render() {
    var cards = document.getElementById("cards");
    if (!cards) return;
    var list = byFilter(state.reports, true);
    cards.replaceChildren.apply(cards, list.map(card));
    document.getElementById("empty").hidden = list.length > 0 || state.reports.length === 0;
    document.getElementById("count").textContent = state.reports.length
      ? t(list.length + " of " + state.reports.length + " briefs", "显示 " + list.length + " / " + state.reports.length + " 篇")
      : "";

    // A model filter applies to the qualitative notes only, so it hides the reports, which name no model.
    var eqList = state.model === "all" ? byFilter(state.equity, false) : [];
    var eqCards = document.getElementById("eq-cards");
    eqCards.replaceChildren.apply(eqCards, eqList.map(card));
    document.getElementById("eq-error").hidden = !state.equityFailed;
    document.getElementById("eq-empty").hidden = state.equityFailed || eqList.length > 0 || state.equity.length === 0;
    document.getElementById("eq-count").textContent = state.equity.length
      ? t(eqList.length + " of " + state.equity.length + " reports", "显示 " + eqList.length + " / " + state.equity.length + " 份")
      : "";

    // Tabs over the two lists: all, the short briefs, or the longer reports. Counts follow the filters.
    var tabs = document.getElementById("tabs");
    var defs = [
      ["all", t("All", "全部"), list.length + eqList.length],
      ["notes", t("Research Briefs", "研究简报"), list.length],
      ["equity", t("Earnings & Sector Reports", "财报与行业报告"), eqList.length],
    ];
    tabs.replaceChildren.apply(
      tabs,
      defs.map(function (d) {
        var b = el("button", "tab");
        b.type = "button";
        b.setAttribute("aria-pressed", String(state.section === d[0]));
        b.appendChild(el("span", "", d[1]));
        b.appendChild(el("span", "tab-count", String(d[2])));
        b.addEventListener("click", function () {
          state.section = d[0];
          render();
        });
        return b;
      }),
    );
    document.getElementById("sec-notes").hidden = state.section === "equity";
    document.getElementById("sec-equity").hidden = state.section === "notes";
    document.getElementById("sec-equity").classList.toggle("alone", state.section === "equity");

    renderTickerPicker();
    document.getElementById("model-filter").replaceChildren(chipGroup(t("Model", "模型"), "model", uniq(state.reports, "model")));

    var stats = document.getElementById("stats");
    var dates = state.reports
      .concat(state.equity)
      .map(function (r) {
        return r.date;
      })
      .sort();
    var items = [
      [String(state.reports.length), t("Research Briefs", "研究简报")],
      [String(state.equity.length), t("Earnings & Sector Reports", "财报与行业报告")],
      [String(uniq(state.reports.concat(state.equity), "ticker").length), t("Tickers & Topics", "标的与主题")],
      [dates.length ? dates[dates.length - 1] : "–", t("Latest", "最新日期")],
    ];
    stats.replaceChildren.apply(
      stats,
      items.map(function (it) {
        // A tile with an address is a link (the skill page).
        var s = el(it[2] ? "a" : "div", it[2] ? "stat stat-link" : "stat");
        if (it[2]) s.href = it[2];
        s.appendChild(el("b", "", it[0]));
        s.appendChild(el("span", "", it[1]));
        return s;
      }),
    );
  }

  // ---- reader: a small Markdown renderer (headings, lists, tables, quotes, rules, bold, links, citations) ----
  function inline(text, prefix) {
    var s = esc(text);
    // [text](https://...) links first, so the citation rule below does not touch them.
    var links = [];
    s = s.replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, function (m, label, url) {
      links.push('<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + "</a>");
      return "\u0000" + (links.length - 1) + "\u0000";
    });
    // <https://...> autolinks (escaped by now).
    s = s.replace(/&lt;(https:\/\/[^\s&]+)&gt;/g, function (m, url) {
      links.push('<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + url + "</a>");
      return "\u0000" + (links.length - 1) + "\u0000";
    });
    // Bare https addresses, as in a source table.
    s = s.replace(/https:\/\/[^\s<>\u0000；，。）)]+/g, function (url) {
      links.push('<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + url + "</a>");
      return "\u0000" + (links.length - 1) + "\u0000";
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    // [1] or [1, 2]: link each number to its source line.
    s = s.replace(/\[(\d+(?:\s*,\s*\d+)*)\]/g, function (m, nums) {
      var anchors = nums.split(/\s*,\s*/).map(function (n) {
        return '<a href="#' + prefix + "-src-" + n + '">' + n + "</a>";
      });
      return '<span class="cite">[' + anchors.join(", ") + "]</span>";
    });
    return s.replace(/\u0000(\d+)\u0000/g, function (m, i) {
      return links[+i];
    });
  }

  function cells(line) {
    return line
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map(function (c) {
        return c.trim();
      });
  }

  // Formula support is local and loaded only for notes with display equations.
  var researchMathReady = null;
  var researchMathQueue = Promise.resolve();
  var readerGeneration = 0;

  function ensureResearchMath() {
    if (!researchMathReady) {
      researchMathReady = new Promise(function (resolve, reject) {
        // Do not enable TeX URL/HTML/require/autoload extensions on published notes.
        window.MathJax = {
          tex: { packages: ["base", "ams"], inlineMath: [], displayMath: [["\\[", "\\]"]] },
          svg: { fontCache: "none" },
          options: { enableMenu: false },
          startup: { typeset: false },
        };
        var script = document.createElement("script");
        script.src = "assets/vendor/mathjax-3.2.0-tex-svg.js";
        script.async = true;
        script.onload = function () {
          if (!window.MathJax || !MathJax.startup || !MathJax.startup.promise) {
            reject(new Error("Formula runtime did not initialize"));
            return;
          }
          MathJax.startup.promise.then(resolve, reject);
        };
        script.onerror = function () {
          script.remove();
          researchMathReady = null;
          reject(new Error("Formula runtime could not be loaded"));
        };
        document.head.appendChild(script);
      });
    }
    return researchMathReady;
  }

  function clearResearchMath(body) {
    if (window.MathJax && typeof MathJax.typesetClear === "function") MathJax.typesetClear([body]);
  }

  function typesetResearchMath(body, generation) {
    var blocks = Array.from(body.querySelectorAll(".research-math"));
    if (!blocks.length) return;
    researchMathQueue = researchMathQueue
      .then(ensureResearchMath)
      .then(function () {
        // A language/note switch may have replaced the body while the runtime loaded.
        if (generation !== readerGeneration || !body.isConnected) return;
        return MathJax.typesetPromise(blocks).then(function () {
          if (generation !== readerGeneration) MathJax.typesetClear(blocks);
        });
      })
      .catch(function (error) {
        // Keep the escaped TeX readable if rendering is unavailable.
        console.error("Research formula rendering failed", error);
      });
  }

  function renderMarkdown(md, prefix) {
    var parts = md.replace(/\r/g, "").split(/^Sources:\s*$/m);
    var lines = parts[0].split("\n");
    var html = [];
    var list = null;
    function closeList() {
      if (list) {
        html.push("</" + list + ">");
        list = null;
      }
    }
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var h = /^(#{1,5})\s+(.*)$/.exec(line);
      var ul = /^\s*[-*]\s+(.*)$/.exec(line);
      var ol = /^\s*\d+\.\s+(.*)$/.exec(line);
      var quote = /^\s*>\s?(.*)$/.exec(line);
      // Display equations are isolated from Markdown and escaped before MathJax.
      if (/^\$\$[ \t]*$/.test(line.trim())) {
        var mathEnd = i + 1;
        while (mathEnd < lines.length && !/^\$\$[ \t]*$/.test(lines[mathEnd].trim())) mathEnd++;
        if (mathEnd < lines.length) {
          closeList();
          html.push('<div class="research-math" role="math">\\[' + esc(lines.slice(i + 1, mathEnd).join("\n")) + '\\]</div>');
          i = mathEnd;
          continue;
        }
      }
      // Only same-site PNGs in a research asset folder; no URLs, traversal or attributes.
      var figure = /^!\[([^\]]*)\]\((assets\/research\/[a-z0-9-]+\/[a-z0-9-]+\.png)\)$/.exec(line.trim());
      if (figure) {
        closeList();
        html.push('<figure class="research-figure"><img src="' + figure[2] + '" alt="' + esc(figure[1]) + '" loading="lazy" decoding="async"></figure>');
      } else if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
        closeList();
        var head = cells(line);
        var rows = [];
        i += 2;
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(cells(lines[i++]));
        i--;
        html.push(
          '<div class="table-scroll"><table><thead><tr>' +
            head
              .map(function (c) {
                return "<th>" + inline(c, prefix) + "</th>";
              })
              .join("") +
            "</tr></thead><tbody>" +
            rows
              .map(function (r) {
                return (
                  "<tr>" +
                  r
                    .map(function (c) {
                      return "<td>" + inline(c, prefix) + "</td>";
                    })
                    .join("") +
                  "</tr>"
                );
              })
              .join("") +
            "</tbody></table></div>",
        );
      } else if (h) {
        closeList();
        var level = Math.min(h[1].length + 2, 5);
        html.push("<h" + level + ">" + inline(h[2], prefix) + "</h" + level + ">");
      } else if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
        closeList();
        html.push("<hr />");
      } else if (ul || ol) {
        var kind = ul ? "ul" : "ol";
        if (list !== kind) {
          closeList();
          html.push("<" + kind + ">");
          list = kind;
        }
        html.push("<li>" + inline((ul || ol)[1], prefix) + "</li>");
      } else if (quote) {
        closeList();
        if (quote[1].trim()) html.push("<blockquote><p>" + inline(quote[1], prefix) + "</p></blockquote>");
      } else if (line.trim() === "") {
        closeList();
      } else {
        closeList();
        html.push("<p>" + inline(line, prefix) + "</p>");
      }
    }
    closeList();
    if (parts[1]) {
      var items = parts[1].split("\n").filter(function (l) {
        return /^\[\d+\]/.test(l);
      });
      html.push('<div class="sources"><h4>' + esc(t("Sources", "出处")) + "</h4><ol>");
      items.forEach(function (l) {
        var m = /^\[(\d+)\]\s*(.*)$/.exec(l);
        // Only https links are made clickable; everything else stays plain text.
        var body = esc(m[2]).replace(/https:\/\/[^\s<]+/g, function (u) {
          return '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + u + "</a>";
        });
        html.push('<li id="' + prefix + "-src-" + m[1] + '">[' + m[1] + "] " + body + "</li>");
      });
      html.push("</ol></div>");
    }
    return html.join("\n");
  }

  function setNoteInAddress(id) {
    try {
      var url = new URL(window.location.href);
      if (id) url.searchParams.set("note", id);
      else url.searchParams.delete("note");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {
      /* the address is a convenience; the reader works without it */
    }
  }

  function openReader(r) {
    var generation = ++readerGeneration;
    var dialog = document.getElementById("reader");
    var body = document.getElementById("reader-body");
    document.getElementById("reader-title").textContent = zh() ? r.title_zh : r.title_en;
    document.getElementById("reader-meta").textContent =
      r.source === "equity"
        ? r.ticker + " · " + r.date + " · " + kindLabel(r.kind) + " · Equity Research"
        : r.source === "skill"
          ? r.ticker + " · " + r.date + " · " + r.model + " · stock-signal"
          : r.ticker + " · " + r.date + " · " + r.model + " · " + t("data: ", "数据：") + r.data;
    var banner = document.getElementById("reader-banner");
    banner.hidden = !BANNERS[r.status];
    if (BANNERS[r.status]) banner.textContent = zh() ? BANNERS[r.status][1] : BANNERS[r.status][0];
    state.current = r;
    // The text follows the page language. Without an English version, say so instead of silently showing Chinese.
    var wantEn = !zh();
    var useEn = wantEn && !!r.path_en;
    var missingEn = wantEn && !r.path_en;
    var links = document.getElementById("reader-links");
    links.hidden = r.source !== "equity" && !missingEn;
    links.replaceChildren();
    if (missingEn) links.appendChild(el("span", "missing-en", "English version not available yet. The Chinese original is shown below."));
    if (r.source === "equity") {
      if (missingEn) links.appendChild(document.createTextNode(" · "));
      var a = el("a", "", t("Original on GitHub", "GitHub 原文"));
      a.href = useEn ? r.github_en : r.github;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      links.appendChild(a);
    }
    var bodyPath = useEn ? r.path_en : r.path;
    body.setAttribute("lang", useEn ? "en" : "zh-CN");
    clearResearchMath(body);
    body.textContent = t("Loading…", "加载中…");
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    setNoteInAddress(r.id);
    fetch(bodyPath)
      .then(function (res) {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then(function (md) {
        // A slower earlier request must not overwrite the note or language chosen since.
        if (generation !== readerGeneration || state.current !== r || bodyPath !== (!zh() && r.path_en ? r.path_en : r.path)) return;
        body.innerHTML = renderMarkdown(md, r.id);
        typesetResearchMath(body, generation);
        dialog.scrollTop = 0;
      })
      .catch(function () {
        body.textContent = t("This text could not be loaded.", "正文加载失败。");
      });
  }

  function initReader() {
    var dialog = document.getElementById("reader");
    document.getElementById("reader-close").addEventListener("click", function () {
      dialog.close();
    });
    document.getElementById("reader-lang").addEventListener("click", function () {
      document.getElementById("lang-btn").click();
    });
    dialog.addEventListener("close", function () {
      // The event arrives late: leave the address alone if another note was opened meanwhile.
      if (!dialog.open) setNoteInAddress(null);
    });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
    // Source links scroll inside the reader instead of changing the page address.
    dialog.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest(".cite a");
      if (!a) return;
      e.preventDefault();
      var target = document.getElementById(a.getAttribute("href").slice(1));
      if (target) target.scrollIntoView({ block: "center" });
    });
  }

  // ?note=<id>: open that note once the list holding it has loaded.
  function openPending() {
    if (!state.pendingNote) return;
    var hit = EXTRAS.concat(state.reports, state.equity).filter(function (r) {
      return r.id === state.pendingNote;
    })[0];
    if (hit) {
      state.pendingNote = null;
      openReader(hit);
    }
  }

  initControls();
  initReader();
  fetch("data/reports.json")
    .then(function (res) {
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    })
    .then(function (data) {
      state.reports = data.reports || [];
      if (state.q) loadBodies();
      render();
      openPending();
    })
    .catch(function () {
      document.getElementById("load-error").hidden = false;
    });
  fetch(EQ_INDEX)
    .then(function (res) {
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    })
    .then(function (data) {
      state.equity = (data.entries || [])
        .map(equityEntry)
        .filter(Boolean)
        .sort(function (a, b) {
          return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
        });
      if (state.q) loadBodies();
      render();
      openPending();
    })
    .catch(function () {
      state.equityFailed = true;
      render();
    });
})();
