/* Renders every Foundry docs page from window.FOUNDRY (docs/data.js).
   Each block fills only the data-slot containers that exist on the current page. */
(function () {
  "use strict";
  var D = window.FOUNDRY;
  if (!D) return;

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") n.textContent = attrs[k];
        else if (k === "class") n.className = attrs[k];
        else n.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }
  function slot(name) { return document.querySelector('[data-slot="' + name + '"]'); }
  function fill(name, nodes) {
    var s = slot(name);
    if (!s) return;
    s.textContent = "";
    nodes.forEach(function (n) { s.appendChild(n); });
  }
  function statusClass(s) { return String(s || "").toLowerCase().replace(/[^a-z]+/g, "-"); }
  function badge(s) { return el("span", { class: "tag " + statusClass(s), text: s }); }

  var stepName = {};
  D.steps.forEach(function (s) { stepName[s.id] = s.name; });
  var techName = {};
  D.techniques.forEach(function (t) { techName[t.id] = t.name; });

  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function paras(list) { return (list || []).map(function (p) { return el("p", { text: p }); }); }

  // Home: intro, pipeline, factory teaser
  if (slot("intro")) fill("intro", paras(D.intro.paragraphs));
  if (slot("pipeline")) fill("pipeline", D.steps.map(function (s, i) {
    return el("li", { class: "step" }, [
      el("span", { class: "step-n", text: String(i + 1) }),
      el("strong", { text: s.name }),
      el("span", { class: "step-desc", text: s.desc })
    ]);
  }));
  if (slot("factory-teaser")) fill("factory-teaser", D.factories.map(function (f) {
    return el("li", {}, [
      el("a", { href: "factories.html#" + slug(f.name), text: f.name }), " ",
      badge(f.status),
      el("span", { class: "muted teaser-io", text: f.input + " -> " + f.product })
    ]);
  }));

  // Factories
  function row(label, value) {
    if (value == null || value === "" || (Array.isArray(value) && !value.length)) return null;
    var v = Array.isArray(value) ? value.join(", ") : value;
    return el("div", { class: "kv" }, [el("dt", { text: label }), el("dd", { text: v })]);
  }
  if (slot("factories")) fill("factories", D.factories.map(function (f) {
    var flow = el("ol", { class: "flow" }, f.flow.map(function (x) { return el("li", { text: x }); }));
    return el("article", { class: "card", id: slug(f.name) }, [
      el("div", { class: "card-head" }, [el("h3", { text: f.name }), badge(f.status)]),
      el("dl", {}, [
        row("Input", f.input),
        row("Product", f.product),
        row("Gates", f.gates),
        row("Reviewers", f.reviewers),
        row("Role agents", f.roles),
        row("Human decision", f.human),
        row("Internal name", f.internalName),
        row("Credit", f.credit)
      ]),
      el("details", {}, [el("summary", { text: "Flow" }), flow]),
      f.note ? el("p", { class: "note", text: f.note }) : null
    ]);
  }));

  // Skills map with technique filter
  if (slot("skills") && slot("filters")) {
    var active = "all";
    var renderSkills = function () {
      var rows = D.skillsMap.filter(function (r) { return active === "all" || r.technique === active; });
      fill("skills", rows.map(function (r) {
        return el("tr", {}, [
          el("td", { "data-label": "Step", text: stepName[r.step] || r.step }),
          el("td", { "data-label": "Technique", text: techName[r.technique] || r.technique }),
          el("td", { "data-label": "Status" }, [badge(r.status)]),
          el("td", { "data-label": "Where", text: r.where }),
          el("td", { "data-label": "How", text: r.note })
        ]);
      }));
      Array.prototype.forEach.call(slot("filters").children, function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-tech") === active));
      });
    };
    var options = [{ id: "all", name: "All" }].concat(D.techniques);
    fill("filters", options.map(function (t) {
      var used = D.skillsMap.some(function (r) { return r.technique === t.id && r.status === "used"; });
      var label = t.name + (t.id !== "all" && !used ? " (planned)" : "");
      var b = el("button", { type: "button", class: "chip", "data-tech": t.id, text: label });
      b.addEventListener("click", function () { active = t.id; renderSkills(); });
      return b;
    }));
    renderSkills();
  }

  // Research: dated entries newest first, then undated ones (roadmap) in phase order
  function researchCard(r) {
    var meta = [el("span", { class: "date", text: r.date || "not started" })];
    if (r.phase != null) meta.push(el("span", { class: "muted", text: "Phase " + r.phase }));
    meta.push(badge(r.status));
    var kids = [
      el("div", { class: "entry-meta" }, meta),
      el("h3", {}, [el("a", { href: "#" + r.id, class: "anchor", text: r.title })]),
      r.summary ? el("p", { text: r.summary }) : null,
      r.output ? el("p", { class: "muted", text: "Output: " + r.output }) : null
    ];
    if (r.findings && r.findings.length) {
      kids.push(el("h4", { text: "Findings" }));
      kids.push(el("ul", {}, r.findings.map(function (x) { return el("li", { text: x }); })));
    }
    if (r.links && r.links.length) {
      kids.push(el("p", { class: "links" }, r.links.map(function (l) {
        return el("a", { class: "button small", href: l.href, text: l.label });
      })));
    }
    return el("article", { class: "entry", id: r.id }, kids);
  }
  if (slot("research")) {
    var all = D.research || [];
    var dated = all.filter(function (r) { return r.date; })
      .sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (b.phase || 0) - (a.phase || 0); });
    var undated = all.filter(function (r) { return !r.date; })
      .sort(function (a, b) { return (a.phase || 0) - (b.phase || 0); });
    var out = dated.map(researchCard);
    if (undated.length) {
      out.push(el("h2", { class: "group", text: dated.length ? "Roadmap" : "Roadmap: nothing finished yet" }));
      out = out.concat(undated.map(researchCard));
    }
    fill("research", out);
  }

  // Decisions page: origin, rules, log
  if (slot("origin")) fill("origin", [el("p", { class: "date", text: D.origin.date })].concat(paras(D.origin.paragraphs)));
  if (slot("rules")) fill("rules", D.intro.rules.map(function (r) { return el("li", { text: r }); }));
  if (slot("decisions")) fill("decisions", D.decisions.map(function (d) {
    return el("tr", { class: d.open ? "open" : "" }, [
      el("td", { "data-label": "Date", class: "nowrap", text: d.date }),
      el("td", { "data-label": "Decision", text: d.decision }),
      el("td", { "data-label": "Why", text: d.why })
    ]);
  }));

  // Releases, newest first
  if (slot("releases")) fill("releases", D.releases.slice().reverse().map(function (r) {
    return el("li", { class: "release" }, [
      el("div", { class: "entry-meta" }, [
        el("strong", { text: r.version }),
        el("span", { class: "muted", text: r.date || "unreleased" }),
        badge(r.status)
      ]),
      el("p", { text: r.notes })
    ]);
  }));

  // Footer
  if (slot("footer")) {
    var a = el("a", { href: D.meta.repo, text: D.meta.repo.replace("https://", "") });
    fill("footer", [el("span", { text: D.meta.name + " - " + D.meta.license + " license - updated " + D.meta.updated + " - " }), a]);
  }
})();
