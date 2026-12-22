(() => {
  "use strict";

  const STORAGE_PREFIX = "wsm_inspection_v1_";
  const SEVERITY_LABELS = {
    "deal-breaker": "Deal-Breaker",
    critical: "Critical",
    major: "Major",
    standard: "Standard",
  };
  const POWER_LABELS = {
    documentation: "Documentation",
    "power-off": "Power OFF",
    "power-on": "Power ON",
    "under-load": "Under Load / Test",
  };
  const STATUS_PRINT_LABELS = {
    pass: "[PASS]",
    caution: "[CAUTION]",
    fail: "[FAIL]",
    na: "[N/A]",
    "": "[   ] UNCHECKED",
  };

  let checklists = [];
  let activeChecklist = null;
  let state = null;
  let activeFilter = "all";
  let searchQuery = "";
  let compactMode = false;

  const $ = (id) => document.getElementById(id);

  function defaultState(checklist) {
    const today = new Date().toISOString().slice(0, 10);
    return {
      checklistId: checklist.id,
      updatedAt: new Date().toISOString(),
      meta: {
        brand: "",
        model: "",
        serial: "",
        year: "",
        hours: "",
        location: "",
        inspector: "",
        date: today,
        powerState: "under-power",
        decision: "",
        repairReserve: "",
        overallNotes: "",
      },
      tools: {},
      items: {},
    };
  }

  function loadState(checklist) {
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + checklist.id);
      if (!raw) return defaultState(checklist);
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(checklist),
        ...parsed,
        meta: { ...defaultState(checklist).meta, ...(parsed.meta || {}) },
        tools: parsed.tools || {},
        items: parsed.items || {},
      };
    } catch {
      return defaultState(checklist);
    }
  }

  function saveState() {
    if (!activeChecklist || !state) return;
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_PREFIX + activeChecklist.id, JSON.stringify(state));
    } catch {
      // Ignore private-mode storage quota failures
    }
  }

  function getItemState(itemId) {
    if (!state.items[itemId]) {
      state.items[itemId] = { status: "", value: "", note: "" };
    }
    return state.items[itemId];
  }

  function allItems(checklist) {
    return checklist.sections.flatMap((s) => s.items);
  }

  function renderTabs() {
    const container = $("checklist-tabs");
    container.innerHTML = "";
    checklists.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "picker-tab" + (activeChecklist && activeChecklist.id === c.id ? " active" : "");
      btn.setAttribute("aria-selected", activeChecklist && activeChecklist.id === c.id ? "true" : "false");

      const itemCount = allItems(c).length;
      const saved = loadState(c);
      const doneCount = Object.values(saved.items || {}).filter((x) => x && x.status).length;

      btn.innerHTML = `
        <span class="picker-cat">${escapeHtml(c.machine_category)}</span>
        <span class="picker-name">${escapeHtml(c.short_title)}</span>
        <span class="picker-sub">${itemCount} checks${doneCount > 0 ? ` · ${doneCount} saved` : ""}</span>
      `;
      btn.addEventListener("click", () => selectChecklist(c.id, true));
      container.appendChild(btn);
    });
  }

  function renderChecklist() {
    const c = activeChecklist;
    const items = allItems(c);
    const dealBreakers = items.filter((i) => i.severity === "deal-breaker").length;

    document.title = `${c.short_title} Inspection Checklist | WeSellMachines.com`;
    $("cl-category-badge").textContent = c.machine_category;
    $("cl-title").textContent = c.title;
    $("cl-summary").textContent = c.summary;
    $("cl-duration").textContent = `~${c.estimated_duration_minutes} min`;
    $("cl-power").textContent = c.power_required_for_full_test ? "Power ON recommended" : "Cold capable";
    $("cl-count").textContent = `${items.length} (${dealBreakers} deal-breakers)`;
    $("cl-version").textContent = `v${c.version} (${c.last_updated})`;
    $("print-doc-meta").textContent = `${c.short_title} · v${c.version} · Printed ${new Date().toISOString().slice(0, 10)}`;

    const stdEl = $("cl-standards");
    stdEl.innerHTML = c.standards_referenced.map((s) => `<li>${escapeHtml(s)}</li>`).join("");

    $("cl-brands").textContent = c.typical_brands.join(" · ");

    // Contextual dofollow WSM links
    const linksEl = $("cl-wsm-links");
    const links = [];
    links.push({ label: c.wsm_links.primary_category_name, url: c.wsm_links.primary_category_url });
    if (c.wsm_links.buying_guide_url) {
      links.push({ label: `Guide: ${c.wsm_links.buying_guide_title}`, url: c.wsm_links.buying_guide_url });
    }
    links.push({ label: c.wsm_links.parent_category_name, url: c.wsm_links.parent_category_url });
    links.push({ label: "Book On-Site Appraisal", url: c.wsm_links.appraisal_url });

    linksEl.innerHTML = links
      .map(
        (l) =>
          `<a class="wsm-link-chip" href="${escapeAttr(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`
      )
      .join("");

    // Bind metadata inputs
    document.querySelectorAll("[data-meta]").forEach((el) => {
      const key = el.getAttribute("data-meta");
      el.value = state.meta[key] || "";
    });

    // Tools checklist
    renderTools();
    // Sections & items
    renderSections();
    // Stats & verdict
    updateStatsAndVerdict();
    renderTabs();
  }

  function renderTools() {
    const toolsList = $("tools-list");
    toolsList.innerHTML = "";
    activeChecklist.required_tools.forEach((tool, idx) => {
      const label = document.createElement("label");
      label.className = "tool-item";
      const checked = Boolean(state.tools[idx]);
      label.innerHTML = `
        <input type="checkbox" ${checked ? "checked" : ""}>
        <span>${escapeHtml(tool)}</span>
      `;
      const cb = label.querySelector("input");
      cb.addEventListener("change", () => {
        state.tools[idx] = cb.checked;
        saveState();
        updateToolsProgress();
      });
      toolsList.appendChild(label);
    });
    updateToolsProgress();
  }

  function updateToolsProgress() {
    const total = activeChecklist.required_tools.length;
    const packed = Object.values(state.tools).filter(Boolean).length;
    $("tools-progress").textContent = `${packed} / ${total} packed`;
  }

  function itemMatchesFilter(item, itemState) {
    if (activeFilter === "deal-breaker" && item.severity !== "deal-breaker") return false;
    if (activeFilter === "pending" && itemState.status !== "") return false;
    if (activeFilter === "issues" && !["caution", "fail"].includes(itemState.status)) return false;

    if (searchQuery) {
      const haystack = `${item.id} ${item.title} ${item.how_to_check} ${item.acceptance_criteria} ${item.red_flags}`.toLowerCase();
      if (!haystack.includes(searchQuery)) return false;
    }
    return true;
  }

  function renderSections() {
    const container = $("sections-container");
    container.innerHTML = "";
    if (compactMode) {
      container.classList.add("compact-mode");
    } else {
      container.classList.remove("compact-mode");
    }

    let visibleTotal = 0;

    activeChecklist.sections.forEach((sec) => {
      const matchedItems = sec.items.filter((item) => itemMatchesFilter(item, getItemState(item.id)));
      if (matchedItems.length === 0) return;
      visibleTotal += matchedItems.length;

      const secEl = document.createElement("section");
      secEl.className = "section-block";

      secEl.innerHTML = `
        <div class="section-header">
          <h3>${escapeHtml(sec.title)}</h3>
          <p>${escapeHtml(sec.description)}</p>
        </div>
        <div class="section-items"></div>
      `;

      const itemsWrap = secEl.querySelector(".section-items");
      matchedItems.forEach((item) => {
        const st = getItemState(item.id);
        const itemEl = document.createElement("div");
        itemEl.className = "check-item";
        itemEl.dataset.itemId = item.id;
        itemEl.dataset.status = st.status || "";

        const measureHtml = item.measurement_unit
          ? `<div class="measure-box">
               <input type="text" class="measure-input" placeholder="Measured" value="${escapeAttr(st.value)}" aria-label="Measured value for ${escapeAttr(item.id)}">
               <span class="measure-unit">${escapeHtml(item.measurement_unit)}</span>
             </div>`
          : "";

        itemEl.innerHTML = `
          <div class="check-top">
            <div class="check-title-wrap">
              <div class="check-badges">
                <span class="code-badge">${escapeHtml(item.id)}</span>
                <span class="sev-badge sev-${escapeAttr(item.severity)}">${escapeHtml(SEVERITY_LABELS[item.severity])}</span>
                <span class="pwr-badge">${escapeHtml(POWER_LABELS[item.power_state])}</span>
              </div>
              <h4 class="check-title">${escapeHtml(item.title)}</h4>
            </div>
            <div class="status-group" role="group" aria-label="Status for ${escapeAttr(item.id)}">
              <button type="button" class="status-btn ${st.status === "pass" ? "active-pass" : ""}" data-set="pass">Pass</button>
              <button type="button" class="status-btn ${st.status === "caution" ? "active-caution" : ""}" data-set="caution">Caution</button>
              <button type="button" class="status-btn ${st.status === "fail" ? "active-fail" : ""}" data-set="fail">Fail</button>
              <button type="button" class="status-btn ${st.status === "na" ? "active-na" : ""}" data-set="na">N/A</button>
            </div>
            <span class="print-status-tag ${st.status ? "print-status-" + st.status : ""}">${STATUS_PRINT_LABELS[st.status || ""]}</span>
          </div>
          <div class="check-details">
            <div class="detail-row"><strong>How to check:</strong> ${escapeHtml(item.how_to_check)}</div>
            <div class="detail-row"><strong>Acceptance criteria:</strong> ${escapeHtml(item.acceptance_criteria)}</div>
            <div class="detail-row detail-redflag"><strong>Red flags:</strong> ${escapeHtml(item.red_flags)}</div>
          </div>
          <div class="check-inputs">
            ${measureHtml}
            <div class="note-box">
              <input type="text" class="note-input" placeholder="Field notes / repair observation…" value="${escapeAttr(st.note)}" aria-label="Notes for ${escapeAttr(item.id)}">
            </div>
          </div>
        `;

        itemEl.querySelectorAll(".status-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-set");
            st.status = st.status === target ? "" : target;
            saveState();
            updateItemVisual(itemEl, st);
            updateStatsAndVerdict();
            renderTabs();
            if (activeFilter === "pending" || activeFilter === "issues") {
              renderSections();
            }
          });
        });

        const measureInput = itemEl.querySelector(".measure-input");
        if (measureInput) {
          measureInput.addEventListener("input", () => {
            st.value = measureInput.value;
            saveState();
          });
        }

        const noteInput = itemEl.querySelector(".note-input");
        noteInput.addEventListener("input", () => {
          st.note = noteInput.value;
          saveState();
        });

        itemsWrap.appendChild(itemEl);
      });

      container.appendChild(secEl);
    });

    if (visibleTotal === 0) {
      container.innerHTML = `<div class="card"><p class="muted-note">No checkpoints match the current filter.</p></div>`;
    }
  }

  function updateItemVisual(itemEl, st) {
    itemEl.dataset.status = st.status || "";
    itemEl.querySelectorAll(".status-btn").forEach((b) => {
      const val = b.getAttribute("data-set");
      b.className = "status-btn" + (st.status === val ? ` active-${val}` : "");
    });
    const printTag = itemEl.querySelector(".print-status-tag");
    printTag.className = "print-status-tag" + (st.status ? ` print-status-${st.status}` : "");
    printTag.textContent = STATUS_PRINT_LABELS[st.status || ""];
  }

  function updateStatsAndVerdict() {
    const items = allItems(activeChecklist);
    const total = items.length;
    let checked = 0;
    let pass = 0;
    let caution = 0;
    let fail = 0;
    let dealBreakerFails = [];
    let criticalFails = [];

    items.forEach((item) => {
      const st = getItemState(item.id);
      if (st.status) checked += 1;
      if (st.status === "pass") pass += 1;
      if (st.status === "caution") caution += 1;
      if (st.status === "fail") {
        fail += 1;
        if (item.severity === "deal-breaker") dealBreakerFails.push(item.id);
        if (item.severity === "critical") criticalFails.push(item.id);
      }
    });

    const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
    $("stat-checked").textContent = `${checked} / ${total} (${pct}%)`;
    $("stat-pass").textContent = String(pass);
    $("stat-caution").textContent = String(caution);
    $("stat-fail").textContent = String(fail);
    $("progress-fill").style.width = `${pct}%`;

    const banner = $("verdict-banner");
    const headline = $("verdict-headline");
    const detail = $("verdict-detail");

    if (dealBreakerFails.length > 0) {
      banner.className = "verdict-banner verdict-fail";
      headline.textContent = `HIGH RISK — ${dealBreakerFails.length} Deal-Breaker Fault(s) Failed (${dealBreakerFails.join(", ")})`;
      detail.textContent =
        "Major geometric, structural, spindle, or CE safety defect detected. Do not purchase without OEM overhaul quote or walk away.";
    } else if (criticalFails.length > 0 || fail > 0 || caution >= 2) {
      banner.className = "verdict-banner verdict-caution";
      headline.textContent = `NEGOTIATE REPAIR RESERVE — ${fail} Fail / ${caution} Caution item(s)`;
      detail.textContent =
        "Machine shows service or reconditioning needs. Quantify spare parts and technician labor before issuing a binding purchase offer.";
    } else if (checked >= Math.ceil(total * 0.8) && fail === 0) {
      banner.className = "verdict-banner verdict-pass";
      headline.textContent = `ENGINEERING APPROVAL READY — ${pass} Pass, 0 Fail (${pct}% completed)`;
      detail.textContent =
        "No deal-breaker or critical faults detected across completed checkpoints. Confirm itemized accessory inventory before deposit.";
    } else {
      banner.className = "verdict-banner verdict-neutral";
      headline.textContent = `Inspection in Progress (${checked} of ${total} checkpoints recorded)`;
      detail.textContent =
        "Tap Pass / Caution / Fail / N/A on each checkpoint above to calculate live risk verdict.";
    }
  }

  function selectChecklist(id, updateUrl) {
    const found = checklists.find((c) => c.id === id) || checklists[0];
    if (!found) return;
    activeChecklist = found;
    state = loadState(found);
    activeFilter = "all";
    searchQuery = "";
    $("search-input").value = "";
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-filter") === "all");
    });

    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("checklist", found.id);
      window.history.replaceState({}, "", url.toString());
    }
    renderChecklist();
  }

  function exportReportJson() {
    if (!activeChecklist || !state) return;
    const payload = {
      report_type: "WeSellMachines Pre-Purchase Inspection Report",
      checklist_id: activeChecklist.id,
      checklist_title: activeChecklist.title,
      checklist_version: activeChecklist.version,
      protocol_author: activeChecklist.author,
      exported_at: new Date().toISOString(),
      machine_metadata: state.meta,
      results: allItems(activeChecklist).map((item) => {
        const st = getItemState(item.id);
        return {
          id: item.id,
          title: item.title,
          severity: item.severity,
          status: st.status || "unchecked",
          measured_value: st.value || null,
          unit: item.measurement_unit || null,
          note: st.note || "",
        };
      }),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const slug = (state.meta.model || activeChecklist.id)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const filename = `wsm-inspection-${slug}-${state.meta.date || "report"}.json`;

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function wireGlobalEvents() {
    document.querySelectorAll("[data-meta]").forEach((el) => {
      const key = el.getAttribute("data-meta");
      const evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => {
        if (!state) return;
        state.meta[key] = el.value;
        saveState();
      });
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter");
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderSections();
      });
    });

    $("search-input").addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderSections();
    });

    $("btn-toggle-details").addEventListener("click", () => {
      compactMode = !compactMode;
      $("btn-toggle-details").textContent = compactMode ? "Detailed View" : "Compact View";
      renderSections();
    });

    $("btn-print").addEventListener("click", () => {
      // Ensure all items are visible when printing
      const prevFilter = activeFilter;
      const prevSearch = searchQuery;
      if (prevFilter !== "all" || prevSearch) {
        activeFilter = "all";
        searchQuery = "";
        renderSections();
      }
      window.print();
      if (prevFilter !== "all" || prevSearch) {
        activeFilter = prevFilter;
        searchQuery = prevSearch;
        renderSections();
      }
    });

    $("btn-export-json").addEventListener("click", exportReportJson);

    $("btn-reset").addEventListener("click", () => {
      if (!activeChecklist) return;
      const ok = window.confirm(
        `Reset all recorded statuses, measurements, and notes for "${activeChecklist.short_title}"?`
      );
      if (!ok) return;
      localStorage.removeItem(STORAGE_PREFIX + activeChecklist.id);
      state = defaultState(activeChecklist);
      renderChecklist();
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  async function init() {
    wireGlobalEvents();
    try {
      const res = await fetch("data/checklists.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const bundle = await res.json();
      checklists = bundle.checklists || [];
      if (!checklists.length) throw new Error("No checklists found in data bundle.");

      const params = new URLSearchParams(window.location.search);
      const requested = params.get("checklist");

      $("loading-state").hidden = true;
      $("checklist-app").hidden = false;
      $("sticky-bar").hidden = false;

      selectChecklist(requested || checklists[0].id, false);
    } catch (err) {
      $("loading-state").innerHTML = `
        <p><strong>Unable to load checklists:</strong> ${escapeHtml(err.message)}</p>
        <p class="muted-note">If opening locally from disk, serve the <code>site/</code> folder with <code>python3 -m http.server</code>.</p>
      `;
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
