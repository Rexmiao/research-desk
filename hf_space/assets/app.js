// Research Desk: lists the notes in data/reports.json and shows one in a reader.
// Static page: it reads files that were published with it and calls no model, data or broker service.
(function () {
  "use strict";
  var root = document.documentElement;
  var state = { reports: [], ticker: "all", model: "all" };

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
    var btn = document.getElementById("lang-btn");
    btn.textContent = lang === "zh" ? "English" : "中文";
    btn.setAttribute("lang", lang === "zh" ? "en" : "zh");
    document.title = lang === "zh" ? "研究台 · Lévy Quant" : "Research Desk · Lévy Quant";
    render();
  }

  function initControls() {
    var q = new URLSearchParams(window.location.search).get("lang");
    var lang = q === "zh" || q === "en" ? q : store("local", "lq-lang") || "en";
    setLang(lang === "zh" ? "zh" : "en");
    if (store("session", "lq-theme") === "light") root.setAttribute("data-theme", "light");
    document.getElementById("lang-btn").addEventListener("click", function () {
      var next = root.getAttribute("data-lang") === "zh" ? "en" : "zh";
      store("local", "lq-lang", next);
      setLang(next);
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
    return t("Sample", "样稿");
  }
  var BANNERS = {
    sample: ["Unreviewed sample: this text is the model's output as written and has not been checked against its sources.", "未复核样稿：以下是模型的原始输出，没有对照出处核对过。"],
    checked: ["Checked against sources, awaiting the author's approval. See the checking scope at the end of the note.", "已对照出处核对，等待作者确认。核对范围见文末。"],
  };

  // ---- list ----
  function visible() {
    return state.reports.filter(function (r) {
      return (state.ticker === "all" || r.ticker === state.ticker) && (state.model === "all" || r.model === state.model);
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

  function uniq(key) {
    var out = [];
    state.reports.forEach(function (r) {
      if (out.indexOf(r[key]) < 0) out.push(r[key]);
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
    head.appendChild(el("p", "meta", r.date + " · " + kindLabel(r.kind) + " · " + (r.language === "zh" ? t("Chinese text", "中文正文") : t("English text", "英文正文"))));
    top.appendChild(head);
    top.appendChild(el("span", "pill " + r.status, statusLabel(r.status)));
    node.appendChild(top);
    node.appendChild(el("p", "note-summary", zh() ? r.summary_zh : r.summary_en));
    var metrics = el("dl", "metrics");
    metrics.appendChild(metric(t("Model", "模型"), r.model));
    metrics.appendChild(metric(t("Data", "数据"), r.data));
    metrics.appendChild(metric(t("Sources", "出处"), String(r.sources)));
    metrics.appendChild(metric(t("Run", "运行"), r.seconds + "s · " + compact(r.tokens_in) + " in"));
    node.appendChild(metrics);
    var actions = el("div", "note-actions");
    var open = el("button", "", t("Read Note", "阅读全文"));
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
    var list = visible();
    cards.replaceChildren.apply(cards, list.map(card));
    document.getElementById("empty").hidden = list.length > 0 || state.reports.length === 0;
    document.getElementById("count").textContent = state.reports.length
      ? t(list.length + " of " + state.reports.length + " notes", "显示 " + list.length + " / " + state.reports.length + " 篇")
      : "";

    var filters = document.getElementById("filters");
    filters.replaceChildren(chipGroup(t("Ticker", "标的"), "ticker", uniq("ticker")), chipGroup(t("Model", "模型"), "model", uniq("model")));

    var stats = document.getElementById("stats");
    var reviewed = state.reports.filter(function (r) {
      return r.status === "reviewed";
    }).length;
    var items = [
      [String(state.reports.length), t("Notes", "笔记")],
      [String(reviewed), t("Reviewed", "已复核")],
      [String(uniq("model").length), t("Models", "模型")],
      [state.built || "–", t("Last Updated", "最近更新")],
    ];
    stats.replaceChildren.apply(
      stats,
      items.map(function (it) {
        var s = el("div", "stat");
        s.appendChild(el("b", "", it[0]));
        s.appendChild(el("span", "", it[1]));
        return s;
      }),
    );
  }

  // ---- reader: a small Markdown renderer (headings, lists, tables, rules, bold, citations) ----
  function inline(text, prefix) {
    var s = esc(text);
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    // [1] or [1, 2]: link each number to its source line.
    s = s.replace(/\[(\d+(?:\s*,\s*\d+)*)\]/g, function (m, nums) {
      var links = nums.split(/\s*,\s*/).map(function (n) {
        return '<a href="#' + prefix + "-src-" + n + '">' + n + "</a>";
      });
      return '<span class="cite">[' + links.join(", ") + "]</span>";
    });
    return s;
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
      var h = /^(#{1,4})\s+(.*)$/.exec(line);
      var ul = /^\s*[-*]\s+(.*)$/.exec(line);
      var ol = /^\s*\d+\.\s+(.*)$/.exec(line);
      if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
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
        var level = Math.min(h[1].length + 2, 4);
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

  function openReader(r) {
    var dialog = document.getElementById("reader");
    var body = document.getElementById("reader-body");
    document.getElementById("reader-title").textContent = zh() ? r.title_zh : r.title_en;
    document.getElementById("reader-meta").textContent = r.ticker + " · " + r.date + " · " + r.model + " · " + t("data: ", "数据：") + r.data;
    var banner = document.getElementById("reader-banner");
    banner.hidden = r.status === "reviewed";
    if (BANNERS[r.status]) banner.textContent = zh() ? BANNERS[r.status][1] : BANNERS[r.status][0];
    body.textContent = t("Loading…", "加载中…");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    fetch(r.path)
      .then(function (res) {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then(function (md) {
        body.innerHTML = renderMarkdown(md, r.id);
        body.scrollTop = 0;
      })
      .catch(function () {
        body.textContent = t("This note could not be loaded.", "这篇笔记加载失败。");
      });
  }

  function initReader() {
    var dialog = document.getElementById("reader");
    document.getElementById("reader-close").addEventListener("click", function () {
      dialog.close();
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

  initControls();
  initReader();
  fetch("data/reports.json")
    .then(function (res) {
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    })
    .then(function (data) {
      state.reports = data.reports || [];
      state.built = data.built;
      render();
    })
    .catch(function () {
      document.getElementById("load-error").hidden = false;
    });
})();
