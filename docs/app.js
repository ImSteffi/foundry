/* Renders the Foundry docs page from window.FOUNDRY (docs/data.js). */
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

  // Intro
  slot("tagline").textContent = D.meta.tagline;
  fill("intro", D.intro.paragraphs.map(function (p) { return el("p", { text: p }); }));
  fill("pipeline", D.steps.map(function (s, i) {
    return el("li", { class: "step" }, [
      el("span", { class: "step-n", text: String(i + 1) }),
      el("strong", { text: s.name }),
      el("span", { class: "step-desc", text: s.desc })
    ]);
  }));
  fill("rules", D.intro.rules.map(function (r) { return el("li", { text: r }); }));

  // Factories
  function row(label, value) {
    if (value == null || value === "" || (Array.isArray(value) && !value.length)) return null;
    var v = Array.isArray(value) ? value.join(", ") : value;
    return el("div", { class: "kv" }, [el("dt", { text: label }), el("dd", { text: v })]);
  }
  fill("factories", D.factories.map(function (f) {
    var flow = el("ol", { class: "flow" }, f.flow.map(function (x) { return el("li", { text: x }); }));
    return el("article", { class: "card" }, [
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
  var active = "all";
  function renderSkills() {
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
  }
  var options = [{ id: "all", name: "All" }].concat(D.techniques);
  fill("filters", options.map(function (t) {
    var used = D.skillsMap.some(function (r) { return r.technique === t.id && r.status === "used"; });
    var label = t.name + (t.id !== "all" && !used ? " (planned)" : "");
    var b = el("button", { type: "button", class: "chip", "data-tech": t.id, text: label });
    b.addEventListener("click", function () { active = t.id; renderSkills(); });
    return b;
  }));
  renderSkills();

  // Origin
  fill("origin", [el("p", { class: "date", text: D.origin.date })].concat(
    D.origin.paragraphs.map(function (p) { return el("p", { text: p }); })));

  // Phases
  fill("phases", D.phases.map(function (p) {
    return el("li", { class: "phase" }, [
      el("div", { class: "phase-head" }, [el("strong", { text: "Phase " + p.n + ": " + p.name }), badge(p.status)]),
      p.output ? el("span", { class: "muted", text: "Output: " + p.output }) : null
    ]);
  }));

  // Decisions
  fill("decisions", D.decisions.map(function (d) {
    return el("tr", { class: d.open ? "open" : "" }, [
      el("td", { "data-label": "Date", class: "nowrap", text: d.date }),
      el("td", { "data-label": "Decision", text: d.decision }),
      el("td", { "data-label": "Why", text: d.why })
    ]);
  }));

  // Releases
  fill("releases", D.releases.map(function (r) {
    return el("li", { class: "release" }, [
      el("strong", { text: r.version }), " ",
      el("span", { class: "muted", text: r.date || "unreleased" }), " ",
      r.status === "unreleased" ? badge("unreleased") : null,
      el("div", { text: r.notes })
    ]);
  }));

  // Footer
  var a = el("a", { href: D.meta.repo, text: D.meta.repo.replace("https://", "") });
  fill("footer", [el("span", { text: D.meta.name + " - " + D.meta.license + " license - updated " + D.meta.updated + " - " }), a]);
})();
