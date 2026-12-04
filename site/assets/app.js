// Progressive enhancement: copy-to-clipboard and the catalog filters.
// The site is fully usable without JS; this only adds interactivity.

(() => {
  // --- Click-to-copy command boxes ---
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".cmd-copy");
    if (!btn) return;
    e.preventDefault();
    const text = btn.getAttribute("data-copy") || "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for non-secure contexts.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      ta.remove();
    }
    const label = btn.querySelector(".cmd-copy-text");
    const prev = label?.textContent;
    btn.classList.add("copied");
    if (label) label.textContent = "Copied";
    clearTimeout(btn._t);
    btn._t = setTimeout(() => {
      btn.classList.remove("copied");
      if (label) label.textContent = prev;
    }, 1600);
  });

  // --- Filtering (landing page only): by type (category) and by topic (tag) ---
  // The choice lives in the address (?category=tools&tag=search), so a tag link
  // from any page opens the catalog already filtered, and a filtered view can
  // be shared.
  const grid = document.getElementById("grid");
  if (!grid) return;
  const cards = [...grid.querySelectorAll(".card")];
  const empty = document.getElementById("empty");
  const status = document.getElementById("filter-status");
  const filters = document.getElementById("filters");
  const groups = [...document.querySelectorAll(".chips[data-facet]")];
  const state = { category: "", tag: "" };

  const offered = (facet, value) =>
    groups.some((g) => g.dataset.facet === facet && [...g.querySelectorAll(".chip")].some((c) => c.dataset.value === value));

  function read() {
    const q = new URLSearchParams(location.search);
    for (const facet of Object.keys(state)) {
      const v = (q.get(facet) || "").toLowerCase();
      state[facet] = v && offered(facet, v) ? v : "";
    }
  }

  function write() {
    const q = new URLSearchParams(location.search);
    for (const [facet, v] of Object.entries(state)) (v ? q.set(facet, v) : q.delete(facet));
    const qs = q.toString();
    history.replaceState(null, "", `${location.pathname}${qs ? `?${qs}` : ""}${location.hash}`);
  }

  function apply() {
    let shown = 0;
    for (const card of cards) {
      const tags = (card.dataset.tags || "").split(" ");
      const show = (!state.category || card.dataset.category === state.category) && (!state.tag || tags.includes(state.tag));
      card.hidden = !show;
      if (show) shown++;
    }
    for (const g of groups) {
      for (const chip of g.querySelectorAll(".chip")) {
        const on = chip.dataset.value === state[g.dataset.facet];
        chip.classList.toggle("is-active", on);
        chip.setAttribute("aria-pressed", String(on));
      }
    }
    for (const t of grid.querySelectorAll(".tag[data-tag]")) t.classList.toggle("is-active", t.dataset.tag === state.tag);
    if (empty) empty.hidden = shown !== 0;
    if (status) {
      const filtered = state.category || state.tag;
      status.textContent = filtered && shown ? `Showing ${shown} of ${cards.length} plugins` : "";
    }
  }

  function set(facet, value) {
    state[facet] = value;
    write();
    apply();
  }

  for (const g of groups) {
    g.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (chip) set(g.dataset.facet, chip.dataset.value);
    });
  }

  // A tag on a card filters to that topic in place (again to clear it).
  grid.addEventListener("click", (e) => {
    const t = e.target.closest(".tag[data-tag]");
    if (!t) return;
    e.preventDefault();
    set("tag", state.tag === t.dataset.tag ? "" : t.dataset.tag);
    if (filters && filters.getBoundingClientRect().top < 0) filters.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("clear-filters")?.addEventListener("click", () => {
    state.category = "";
    state.tag = "";
    write();
    apply();
  });

  read();
  apply();
})();
