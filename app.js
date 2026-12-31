(function () {
  const data = window.FAMILY_DATA;

  const emblemView = document.getElementById("tree-emblem-view");
  const explorerView = document.getElementById("tree-explorer-view");
  const detailPanel = document.getElementById("tree-detail-panel");
  const visualWrap = document.getElementById("tree-visual-wrap");
  const directoryWrap = document.getElementById("tree-directory-wrap");
  const treeContainer = document.getElementById("tree-generations");

  const viewTreeBtn = document.getElementById("view-tree-btn");
  const viewCardsBtn = document.getElementById("view-cards-btn");
  const searchInput = document.getElementById("tree-search");
  const branchButtons = document.querySelectorAll(".chip[data-branch]");
  const toggleSiblings = document.getElementById("toggle-siblings");

  const storyGrid = document.getElementById("story-grid");
  const timelineList = document.getElementById("timeline-list");
  const researchCards = document.getElementById("research-cards");
  const sourcesTbody = document.getElementById("sources-tbody");
  const modal = document.getElementById("person-modal");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  if (!data) {
    if (emblemView) {
      emblemView.innerHTML = `<p class="section-desc">Erro ao carregar <code>family-data.js</code>.</p>`;
    }
    return;
  }

  // Direct ascending lineage graph (person -> documented parents)
  const PEDIGREE_EDGES = {
    evandro: ["socorro"],
    socorro: ["cicero", "maria-carmo"],
    cicero: ["manoel-augusto", "alexandrina"],
    "maria-carmo": ["joao-caetano", "josefa-muniz"],
    "manoel-augusto": ["augusto-ferreira", "francisca-espirito-santo"],
    alexandrina: ["joaquim-leocadio", "josefa-leocadio"],
    "joao-caetano": ["maria-josefa"],
    "francisca-espirito-santo": ["jose-calorindo", "honoria-souza"],
    "maria-josefa": ["pedro-flor", "maria-francisca-conc"]
  };

  let activeBranch = "all";
  let searchQuery = "";
  let treeStarted = false;
  // Trail stack from Evandro up to the current trunk node in focus
  let lineagePath = ["evandro"];
  let selectedPersonId = "evandro";
  let detailCollateralsOpen = false;
  let mapInstance = null;
  const markersById = {};

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shortDisplayName(fullName) {
    if (!fullName) return "";
    const parts = fullName.trim().split(/\s+/);
    if (parts.length <= 2) return fullName;
    const connectors = new Set(["do", "da", "de", "dos", "das", "e"]);
    if (connectors.has(parts[1].toLowerCase()) && parts.length >= 3) {
      return `${parts[0]} ${parts[1]} ${parts[2]}`;
    }
    return `${parts[0]} ${parts[1]}`;
  }

  function findPerson(id) {
    return data.people.find((p) => p.id === id);
  }

  function shortDateLabel(datesStr) {
    if (!datesStr) return "";
    if (datesStr.includes("Pessoa viva") || datesStr.includes("viva")) return "Pessoa viva";
    const m = datesStr.match(/c\.\s*\d{4}|\d{2}\/\d{2}\/\d{4}|\d{4}/g);
    if (m && m.length >= 2) return `${m[0]} – ${m[m.length - 1]}`;
    if (m && m.length === 1) {
      if (datesStr.toLowerCase().includes("falec")) return `† ${m[0]}`;
      return m[0];
    }
    return datesStr.length > 26 ? datesStr.slice(0, 24) + "…" : datesStr;
  }

  function getCollateralsFor(personId) {
    if (personId === "cicero") {
      return ["josefa-irma", "maria-irma", "regina-irma"].map(findPerson).filter(Boolean);
    }
    if (personId === "maria-carmo") {
      return ["irene-muniz"].map(findPerson).filter(Boolean);
    }
    if (personId === "manoel-augusto") {
      return [
        "maria-francisca-ferreira",
        "jose-augusto",
        "joana-espirito-santo",
        "joao-augusto",
        "antonio-augusto",
        "levino-augusto",
        "margarida-pereira",
        "dulcelene"
      ]
        .map(findPerson)
        .filter(Boolean);
    }
    if (personId === "alexandrina") {
      return [
        "joao-leocadio",
        "genuina",
        "adalgisa",
        "francisca-felisbina",
        "rozenda",
        "jose-leocadio",
        "quiteria",
        "francisco-leocadio"
      ]
        .map(findPerson)
        .filter(Boolean);
    }
    if (personId === "joaquim-leocadio") {
      return [
        "felismina",
        "francisca-felisbina",
        "rozenda",
        "jose-leocadio",
        "quiteria",
        "francisco-leocadio",
        "joao-leocadio",
        "genuina",
        "adalgisa"
      ]
        .map(findPerson)
        .filter(Boolean);
    }
    if (personId === "francisca-espirito-santo") {
      return [
        "maria-francisca-ferreira",
        "jose-augusto",
        "joana-espirito-santo",
        "joao-augusto",
        "antonio-augusto",
        "levino-augusto"
      ]
        .map(findPerson)
        .filter(Boolean);
    }
    if (personId === "levino-augusto") {
      return ["margarida-pereira", "dulcelene"].map(findPerson).filter(Boolean);
    }
    return [];
  }

  function collateralButtonLabel(personId, count) {
    if (personId === "manoel-augusto") return `Ver ${count - 2} irmãos + cunhada e sobrinha`;
    if (personId === "alexandrina") return `Ver ${count} irmãos e meios-irmãos`;
    if (personId === "joaquim-leocadio") return `Ver 1ª união (Felismina) e ${count - 1} filhos`;
    if (personId === "francisca-espirito-santo") return `Ver ${count} outros filhos documentados`;
    if (personId === "levino-augusto") return `Ver esposa e filha (Dulcelene)`;
    if (personId === "maria-carmo") return `Ver irmã confirmada (Irene Muniz)`;
    return `Ver ${count} irmãs deste ramo`;
  }

  function buildPathTo(targetId) {
    // BFS from evandro along PEDIGREE_EDGES so any person opens inside the tree
    const queue = [["evandro"]];
    const seen = new Set(["evandro"]);
    while (queue.length) {
      const path = queue.shift();
      const last = path[path.length - 1];
      if (last === targetId) return path;
      for (const next of PEDIGREE_EDGES[last] || []) {
        if (!seen.has(next)) {
          seen.add(next);
          queue.push([...path, next]);
        }
      }
    }
    return ["evandro"];
  }

  // =========================================================
  // MODO 1A: SÍMBOLO DA ÁRVORE (ESTADO INICIAL)
  // =========================================================
  function renderTreeEmblem() {
    emblemView.hidden = treeStarted;
    explorerView.hidden = !treeStarted;
    detailPanel.hidden = !treeStarted;
    if (treeStarted) return;

    emblemView.innerHTML = `
      <div class="tree-emblem-card" id="open-tree-symbol" role="button" tabindex="0" aria-label="Tocar na árvore genealógica para expandir as gerações">
        <svg class="tree-emblem-svg" viewBox="0 0 340 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="trunkGrad" x1="170" y1="115" x2="170" y2="265" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0f766e" />
              <stop offset="55%" stop-color="#854d0e" />
              <stop offset="100%" stop-color="#9a3412" />
            </linearGradient>
            <radialGradient id="canopyTeal" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stop-color="rgba(16, 185, 129, 0.42)" />
              <stop offset="100%" stop-color="rgba(15, 118, 110, 0.14)" />
            </radialGradient>
            <radialGradient id="canopySky" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stop-color="rgba(14, 165, 233, 0.34)" />
              <stop offset="100%" stop-color="rgba(3, 105, 161, 0.1)" />
            </radialGradient>
            <radialGradient id="canopyWarm" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="rgba(245, 158, 11, 0.32)" />
              <stop offset="100%" stop-color="rgba(194, 65, 12, 0.08)" />
            </radialGradient>
          </defs>

          <!-- Translucent Liquid Glass canopy layers -->
          <circle cx="170" cy="108" r="88" fill="url(#canopyTeal)" stroke="rgba(255,255,255,0.8)" stroke-width="1.5" />
          <circle cx="106" cy="126" r="56" fill="url(#canopyWarm)" stroke="rgba(255,255,255,0.75)" stroke-width="1.4" />
          <circle cx="234" cy="126" r="56" fill="url(#canopySky)" stroke="rgba(255,255,255,0.75)" stroke-width="1.4" />
          <circle cx="142" cy="70" r="48" fill="rgba(255,255,255,0.34)" stroke="rgba(255,255,255,0.85)" stroke-width="1.2" />
          <circle cx="204" cy="76" r="44" fill="rgba(52,211,153,0.22)" stroke="rgba(255,255,255,0.82)" stroke-width="1.2" />

          <!-- Flowing roots and organic branching trunk -->
          <path d="M170 236 C152 248, 124 256, 98 258 M170 236 C188 248, 216 256, 242 258 M170 236 C166 250, 156 260, 146 265 M170 236 C174 250, 184 260, 194 265"
            stroke="url(#trunkGrad)" stroke-width="3.2" stroke-linecap="round" opacity="0.82" />

          <path d="M164 238 C166 196, 166 168, 167 132 C167 104, 154 88, 134 72 M176 238 C174 196, 174 168, 173 132 C173 104, 188 90, 210 74"
            stroke="url(#trunkGrad)" stroke-width="5.5" stroke-linecap="round" />

          <!-- Left & right upper branches -->
          <path d="M168 158 C142 146, 118 134, 96 116 M172 158 C198 146, 222 134, 244 116 M168 118 C154 96, 134 80, 108 66 M172 118 C188 96, 208 80, 234 66"
            stroke="#0f766e" stroke-width="3" stroke-linecap="round" opacity="0.88" />

          <!-- Glowing generation fruit/leaf buds inside the canopy -->
          <circle cx="96" cy="116" r="7" fill="#c2410c" stroke="#fff" stroke-width="2" />
          <circle cx="244" cy="116" r="7" fill="#0369a1" stroke="#fff" stroke-width="2" />
          <circle cx="108" cy="66" r="6.5" fill="#b45309" stroke="#fff" stroke-width="2" />
          <circle cx="234" cy="66" r="6.5" fill="#0f766e" stroke="#fff" stroke-width="2" />
          <circle cx="134" cy="72" r="5.5" fill="#0f766e" stroke="#fff" stroke-width="2" />
          <circle cx="210" cy="74" r="5.5" fill="#0284c7" stroke="#fff" stroke-width="2" />
          <circle cx="170" cy="156" r="7.5" fill="#0f766e" stroke="#fff" stroke-width="2.2" />
          <circle cx="170" cy="228" r="8" fill="#0f766e" stroke="#fff" stroke-width="2.4" />
        </svg>

        <div class="emblem-root-pill">
          <span class="emblem-root-dot" aria-hidden="true"></span>
          <span>Raiz: Evandro Ferreira Paulino · 1ª Geração</span>
        </div>

        <h3 class="emblem-title">Toque na árvore para explorar suas raízes</h3>
        <p class="emblem-sub">
          Comece pela raiz e vá clicando em cada ramo para revelar avós, bisavós, tetravós e irmãos até c. 1850.
        </p>
        <button type="button" class="emblem-cta" id="btn-start-tree">
          <span>Explorar árvore genealógica</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    `;

    const triggerOpen = () => {
      treeStarted = true;
      lineagePath = ["evandro"];
      selectedPersonId = "evandro";
      detailCollateralsOpen = false;
      renderTreeSection();
    };

    const card = document.getElementById("open-tree-symbol");
    const btn = document.getElementById("btn-start-tree");
    if (card) {
      card.addEventListener("click", triggerOpen);
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          triggerOpen();
        }
      });
    }
    if (btn) {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        triggerOpen();
      });
    }
  }

  // =========================================================
  // MODO 1B: ÁRVORE VISUAL PROGRESSIVA (SEM POLUIÇÃO NO CELULAR)
  // =========================================================
  function renderFocusedExplorer() {
    emblemView.hidden = true;
    explorerView.hidden = false;
    detailPanel.hidden = false;

    const focusId = lineagePath[lineagePath.length - 1];
    const focusPerson = findPerson(focusId);
    if (!focusPerson) return;

    const parents = (PEDIGREE_EDGES[focusId] || []).map(findPerson).filter(Boolean);
    const parentGen = parents.length ? parents[0].generation : focusPerson.generation;

    // 6-generation meter
    const genMeterHtml = [1, 2, 3, 4, 5, 6]
      .map((lvl) => {
        const cls =
          lvl === parentGen
            ? "is-active"
            : lvl <= focusPerson.generation
            ? "is-reached"
            : "";
        return `<span class="gen-pip ${cls}">${lvl}ª</span>`;
      })
      .join("");

    // Clickable breadcrumb trail along the trunk
    const trailHtml = lineagePath
      .map((pid, idx) => {
        const p = findPerson(pid);
        if (!p) return "";
        const shortName =
          shortDisplayName(p.name) + (idx === 0 ? " (Raiz)" : "");
        const isCurrent = idx === lineagePath.length - 1;
        return `
          ${idx > 0 ? `<span class="trail-sep" aria-hidden="true">›</span>` : ""}
          <button type="button" class="trail-btn ${isCurrent ? "is-current" : ""}" data-trail-idx="${idx}">
            ${escapeHtml(shortName)}
          </button>
        `;
      })
      .join("");

    // Canopy parent leaf cards (0, 1, or 2 cards side-by-side)
    let canopyHtml = "";
    let svgConnectorHtml = "";

    if (parents.length === 2) {
      const marriageBadge =
        focusId === "cicero"
          ? `<span class="canopy-marriage-badge">💍 02/04/1934 · Água Preta</span>`
          : "";

      canopyHtml = `
        <div class="canopy-parents-grid">
          ${parents
            .map((parent) => renderLeafCard(parent))
            .join("")}
        </div>
      `;
      svgConnectorHtml = `
        <div class="canopy-svg-wrap" aria-hidden="true">
          ${marriageBadge}
          <svg viewBox="0 0 320 58" preserveAspectRatio="none">
            <defs>
              <linearGradient id="branchLeft" x1="160" y1="58" x2="80" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#0f766e" stop-opacity="0.7" />
                <stop offset="100%" stop-color="#c2410c" stop-opacity="0.6" />
              </linearGradient>
              <linearGradient id="branchRight" x1="160" y1="58" x2="240" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#0f766e" stop-opacity="0.7" />
                <stop offset="100%" stop-color="#0369a1" stop-opacity="0.6" />
              </linearGradient>
            </defs>
            <path d="M 160 58 C 160 28, 78 36, 78 0" fill="none" stroke="url(#branchLeft)" stroke-width="3" stroke-linecap="round" />
            <path d="M 160 58 C 160 28, 242 36, 242 0" fill="none" stroke="url(#branchRight)" stroke-width="3" stroke-linecap="round" />
            <circle cx="160" cy="40" r="4" fill="#0f766e" />
          </svg>
        </div>
      `;
    } else if (parents.length === 1) {
      canopyHtml = `
        <div class="canopy-parents-grid is-single">
          ${renderLeafCard(parents[0])}
        </div>
      `;
      svgConnectorHtml = `
        <div class="canopy-svg-wrap" aria-hidden="true">
          <svg viewBox="0 0 320 52" preserveAspectRatio="none">
            <path d="M 160 52 L 160 0" fill="none" stroke="rgba(15,118,110,0.62)" stroke-width="3" stroke-linecap="round" />
            <circle cx="160" cy="26" r="3.5" fill="#0f766e" />
          </svg>
        </div>
      `;
    } else {
      canopyHtml = `
        <div class="canopy-end-crown">
          🌱 <strong>Topo documentado deste ramo (${focusPerson.generation}ª geração)</strong><br/>
          Registros anteriores a este nome seguem em investigação nos livros paroquiais.
        </div>
      `;
      svgConnectorHtml = `
        <div class="canopy-svg-wrap" style="height:34px;" aria-hidden="true">
          <svg viewBox="0 0 320 34" preserveAspectRatio="none">
            <path d="M 160 34 L 160 0" fill="none" stroke="rgba(15,118,110,0.4)" stroke-width="2.5" stroke-dasharray="4 4" />
          </svg>
        </div>
      `;
    }

    const canStepBack = lineagePath.length > 1;
    const prevPerson = canStepBack ? findPerson(lineagePath[lineagePath.length - 2]) : null;

    explorerView.innerHTML = `
      <div class="explorer-topbar">
        <div class="gen-meter" title="Progresso pelas 6 gerações">${genMeterHtml}</div>
        <button type="button" class="btn-reset-symbol" id="btn-back-symbol">🌳 Símbolo</button>
      </div>

      <div class="lineage-trail" aria-label="Caminho na árvore">${trailHtml}</div>

      <div class="tree-canopy-stage">
        ${canopyHtml}
        ${svgConnectorHtml}
        <div class="trunk-wrap">
          <button type="button" class="trunk-card branch-${escapeHtml(focusPerson.branch)} ${
      selectedPersonId === focusPerson.id ? "is-selected" : ""
    }" data-select-person="${escapeHtml(focusPerson.id)}">
            <span class="role-tag">${escapeHtml(focusPerson.role)}</span>
            <strong class="trunk-name">${escapeHtml(focusPerson.name)}</strong>
            <span class="trunk-meta">${escapeHtml(shortDateLabel(focusPerson.dates))}</span>
          </button>
          ${
            canStepBack && prevPerson
              ? `<button type="button" class="trunk-back-btn" id="btn-step-down">← Descer para ${escapeHtml(
                  shortDisplayName(prevPerson.name)
                )}</button>`
              : ""
          }
        </div>
      </div>
    `;

    // Wire events
    document.getElementById("btn-back-symbol").addEventListener("click", () => {
      treeStarted = false;
      renderTreeSection();
    });

    explorerView.querySelectorAll("[data-trail-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.trailIdx);
        lineagePath = lineagePath.slice(0, idx + 1);
        selectedPersonId = lineagePath[lineagePath.length - 1];
        detailCollateralsOpen = false;
        renderTreeSection();
      });
    });

    const stepDownBtn = document.getElementById("btn-step-down");
    if (stepDownBtn) {
      stepDownBtn.addEventListener("click", () => {
        if (lineagePath.length > 1) {
          lineagePath = lineagePath.slice(0, -1);
          selectedPersonId = lineagePath[lineagePath.length - 1];
          detailCollateralsOpen = false;
          renderTreeSection();
        }
      });
    }

    explorerView.querySelectorAll("[data-select-person]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedPersonId = btn.dataset.selectPerson;
        detailCollateralsOpen = false;
        renderFocusedExplorer();
        renderDetailPanel();
      });
    });

    explorerView.querySelectorAll("[data-climb-id]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const nextId = btn.dataset.climbId;
        lineagePath = [...lineagePath, nextId];
        selectedPersonId = nextId;
        detailCollateralsOpen = false;
        renderTreeSection();
      });
    });
  }

  function renderLeafCard(person) {
    const grandParents = PEDIGREE_EDGES[person.id] || [];
    const collaterals = getCollateralsFor(person.id);
    const isSelected = selectedPersonId === person.id;

    let actionEl = "";
    if (grandParents.length > 0) {
      actionEl = `<button type="button" class="leaf-expand-btn" data-climb-id="${escapeHtml(
        person.id
      )}">🌿 Pais (+${grandParents.length}) ↑</button>`;
    } else if (collaterals.length > 0) {
      actionEl = `<div class="leaf-hint-end">Toque acima p/ ver ramo</div>`;
    } else {
      actionEl = `<div class="leaf-hint-end">${person.generation}ª geração · Toque p/ detalhes</div>`;
    }

    return `
      <div class="leaf-node branch-${escapeHtml(person.branch)} ${isSelected ? "is-selected" : ""}">
        <button type="button" class="leaf-card-btn" data-select-person="${escapeHtml(person.id)}">
          <span class="leaf-role">${escapeHtml(person.role)}</span>
          <strong class="leaf-name">${escapeHtml(person.name)}</strong>
          <span class="leaf-date">${escapeHtml(shortDateLabel(person.dates))}</span>
        </button>
        ${actionEl}
      </div>
    `;
  }

  // =========================================================
  // PAINEL EXPANSÍVEL DE DETALHES (IN-PLACE NO MODO ÁRVORE)
  // =========================================================
  function personChipButtons(ids, attrName = "data-panel-jump") {
    return ids
      .map((id) => findPerson(id))
      .filter(Boolean)
      .map(
        (rel) =>
          `<button type="button" class="btn-link secondary" ${attrName}="${escapeHtml(
            rel.id
          )}">${escapeHtml(rel.name)}</button>`
      )
      .join("");
  }

  function renderDetailPanel() {
    if (!treeStarted) {
      detailPanel.hidden = true;
      return;
    }
    const person = findPerson(selectedPersonId);
    if (!person) return;

    detailPanel.hidden = false;

    const childIds = data.people
      .filter((other) => (other.parentIds || []).includes(person.id))
      .map((other) => other.id);

    const ascParents = PEDIGREE_EDGES[person.id] || [];
    const collaterals = getCollateralsFor(person.id);

    const climbBtn =
      ascParents.length > 0 && lineagePath[lineagePath.length - 1] !== person.id
        ? `<button type="button" class="btn-link" data-panel-climb="${escapeHtml(
            person.id
          )}">🌿 Subir galho na árvore (ver pais ↑)</button>`
        : "";

    const collatToggleBtn =
      collaterals.length > 0
        ? `<button type="button" class="btn-link secondary" id="btn-toggle-panel-collat">${
            detailCollateralsOpen
              ? "Ocultar irmãos e colaterais"
              : collateralButtonLabel(person.id, collaterals.length)
          }</button>`
        : "";

    const collatGridHtml =
      detailCollateralsOpen && collaterals.length > 0
        ? `
        <div class="detail-collaterals-box">
          <strong>Familiares colaterais deste ramo (${collaterals.length}):</strong>
          <div class="detail-collaterals-grid">
            ${collaterals
              .map(
                (c) => `
              <button type="button" class="collat-mini-card branch-${escapeHtml(
                c.branch
              )}" data-panel-jump="${escapeHtml(c.id)}">
                <strong>${escapeHtml(c.name)}</strong>
                <small>${escapeHtml(c.role)} · ${escapeHtml(shortDateLabel(c.dates))}</small>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    const parentsHtml = person.parentIds?.length
      ? `<div><strong>Pais:</strong><div class="modal-family-nav">${personChipButtons(
          person.parentIds
        )}</div></div>`
      : "";
    const partnersHtml = person.partnerIds?.length
      ? `<div><strong>Cônjuge / Parceria:</strong><div class="modal-family-nav">${personChipButtons(
          person.partnerIds
        )}</div></div>`
      : "";
    const childrenHtml = childIds.length
      ? `<div><strong>Filhos na árvore:</strong><div class="modal-family-nav">${personChipButtons(
          childIds
        )}</div></div>`
      : "";

    const linksHtml = (person.sources || [])
      .map(
        (s) =>
          `<a class="btn-link secondary" href="${escapeHtml(
            s.url
          )}" target="_blank" rel="noopener">${escapeHtml(s.label)} ↗</a>`
      )
      .join("");

    detailPanel.innerHTML = `
      <div class="detail-head">
        <div class="detail-badges">
          <span class="role-tag">${escapeHtml(person.role)}</span>
          <span class="fs-id">${escapeHtml(person.fsId)}</span>
        </div>
      </div>
      <h3 class="detail-title">${escapeHtml(person.name)}</h3>
      <p class="detail-bio">${escapeHtml(person.bio)}</p>
      <div class="detail-facts">
        <div><strong>Datas:</strong> ${escapeHtml(person.dates)}</div>
        <div><strong>Locais:</strong> ${escapeHtml(person.places)}</div>
        <div><strong>Perfil / Ocupação:</strong> ${escapeHtml(person.occupation)}</div>
        ${parentsHtml}
        ${partnersHtml}
        ${childrenHtml}
      </div>
      <div class="detail-actions-row">
        ${climbBtn}
        ${collatToggleBtn}
        ${linksHtml}
      </div>
      ${collatGridHtml}
    `;

    const toggleBtn = document.getElementById("btn-toggle-panel-collat");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        detailCollateralsOpen = !detailCollateralsOpen;
        renderDetailPanel();
      });
    }

    const panelClimb = detailPanel.querySelector("[data-panel-climb]");
    if (panelClimb) {
      panelClimb.addEventListener("click", () => {
        const pid = panelClimb.dataset.panelClimb;
        lineagePath = buildPathTo(pid);
        selectedPersonId = pid;
        detailCollateralsOpen = false;
        renderTreeSection();
      });
    }

    detailPanel.querySelectorAll("[data-panel-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const jumpId = btn.dataset.panelJump;
        selectedPersonId = jumpId;
        if (PEDIGREE_EDGES[jumpId] || jumpId === "evandro") {
          lineagePath = buildPathTo(jumpId);
        }
        detailCollateralsOpen = false;
        renderFocusedExplorer();
        renderDetailPanel();
        detailPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
  }

  function renderTreeSection() {
    renderTreeEmblem();
    if (treeStarted) {
      renderFocusedExplorer();
      renderDetailPanel();
    }
  }

  // =========================================================
  // MODO 2: DIAGRAMA/DIRETÓRIO COMPLETO DOS 37 PARENTES
  // =========================================================
  function matchesFilter(p, q, showSiblings) {
    if (!showSiblings && p.isSibling) return false;
    if (activeBranch !== "all" && p.branch !== activeBranch && p.branch !== "nucleo") {
      return false;
    }
    if (q) {
      const hay = `${p.name} ${p.places} ${p.occupation} ${p.role} ${p.fsId}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function renderGenerationCards() {
    const showSiblings = toggleSiblings.checked;
    const q = searchQuery.trim().toLowerCase();
    const filtered = data.people.filter((p) => matchesFilter(p, q, showSiblings));

    const html = data.generations
      .map((gen) => {
        const members = filtered.filter((p) => p.generation === gen.level);
        if (!members.length) return "";
        const cards = members
          .map(
            (p) => `
          <button type="button" class="person-card branch-${escapeHtml(p.branch)} ${
              p.isSibling ? "is-sibling" : ""
            }" data-person-id="${escapeHtml(p.id)}">
            <div class="person-top">
              <span class="role-tag">${escapeHtml(p.role)}</span>
              <span class="fs-id">${escapeHtml(p.fsId)}</span>
            </div>
            <h3 class="person-name">${escapeHtml(p.name)}</h3>
            <p class="person-meta">${escapeHtml(p.dates)}</p>
            <p class="person-meta">${escapeHtml(p.places)}</p>
            <p class="person-occupation">${escapeHtml(p.occupation)}</p>
          </button>
        `
          )
          .join("");

        return `
          <div class="generation-row">
            <div class="generation-header">
              <span class="generation-title">${escapeHtml(gen.title)}</span>
              <span class="generation-sub">${escapeHtml(gen.subtitle)}</span>
            </div>
            <div class="cards-grid">${cards}</div>
          </div>
        `;
      })
      .join("");

    treeContainer.innerHTML =
      html || `<p class="section-desc">Nenhuma pessoa encontrada para esse filtro.</p>`;

    treeContainer.querySelectorAll(".person-card").forEach((btn) => {
      btn.addEventListener("click", () => openPersonModal(btn.dataset.personId));
    });
  }

  // =========================================================
  // MODAL (MAPA & DIRETÓRIO)
  // =========================================================
  function openPersonModal(personId) {
    const person = findPerson(personId);
    if (!person) return;

    const childIds = data.people
      .filter((other) => (other.parentIds || []).includes(person.id))
      .map((other) => other.id);

    const parentsHtml = person.parentIds?.length
      ? `<div><strong>Pais:</strong><div class="modal-family-nav">${personChipButtons(
          person.parentIds,
          "data-jump-person"
        )}</div></div>`
      : "";
    const partnersHtml = person.partnerIds?.length
      ? `<div><strong>Cônjuge / Parceria:</strong><div class="modal-family-nav">${personChipButtons(
          person.partnerIds,
          "data-jump-person"
        )}</div></div>`
      : "";
    const childrenHtml = childIds.length
      ? `<div><strong>Filhos na árvore:</strong><div class="modal-family-nav">${personChipButtons(
          childIds,
          "data-jump-person"
        )}</div></div>`
      : "";
    const siblingsHtml = person.siblingIds?.length
      ? `<div><strong>Irmãos e colaterais:</strong><div class="modal-family-nav">${personChipButtons(
          person.siblingIds,
          "data-jump-person"
        )}</div></div>`
      : "";

    const linksHtml = (person.sources || [])
      .map(
        (s) =>
          `<a class="btn-link" href="${escapeHtml(
            s.url
          )}" target="_blank" rel="noopener">${escapeHtml(s.label)}</a>`
      )
      .join("");

    modalBody.innerHTML = `
      <span class="role-tag">${escapeHtml(person.role)} · ${escapeHtml(person.fsId)}</span>
      <h2 id="modal-name" style="margin-top:0.55rem;margin-bottom:0.4rem;">${escapeHtml(
        person.name
      )}</h2>
      <p style="margin-top:0;color:var(--muted);">${escapeHtml(person.bio)}</p>
      <div class="modal-detail-list">
        <div><strong>Datas:</strong> ${escapeHtml(person.dates)}</div>
        <div><strong>Locais:</strong> ${escapeHtml(person.places)}</div>
        <div><strong>Perfil / Ocupação:</strong> ${escapeHtml(person.occupation)}</div>
        ${parentsHtml}
        ${partnersHtml}
        ${childrenHtml}
        ${siblingsHtml}
      </div>
      <div class="modal-links">${linksHtml}</div>
    `;

    modalBody.querySelectorAll("[data-jump-person]").forEach((btn) => {
      btn.addEventListener("click", () => openPersonModal(btn.dataset.jumpPerson));
    });

    modal.hidden = false;
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
  }

  // =========================================================
  // HISTÓRIAS, LINHA DO TEMPO, PESQUISA E MAPA
  // =========================================================
  function renderStories() {
    storyGrid.innerHTML = data.stories
      .map(
        (s) => `
      <article class="story-card ${s.featured ? "story-card-featured" : ""}">
        <div class="story-icon" aria-hidden="true">${s.icon}</div>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.text)}</p>
      </article>
    `
      )
      .join("");
  }

  function renderTimeline() {
    timelineList.innerHTML = data.timeline
      .map(
        (t) => `
      <div class="timeline-item">
        <div class="timeline-year">${escapeHtml(t.year)}</div>
        <h4>${escapeHtml(t.title)}</h4>
        <p>${escapeHtml(t.text)}</p>
      </div>
    `
      )
      .join("");
  }

  function renderResearch() {
    researchCards.innerHTML = data.researchMethodology
      .map(
        (block) => `
      <article class="research-card">
        <h3>${escapeHtml(block.title)}</h3>
        <ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </article>
    `
      )
      .join("");

    sourcesTbody.innerHTML = data.primarySources
      .map(
        (src) => `
      <tr>
        <td><strong>${escapeHtml(src.year)}</strong></td>
        <td>${escapeHtml(src.doc)}</td>
        <td>${escapeHtml(src.people)}</td>
        <td>${escapeHtml(src.place)}</td>
        <td><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener">${escapeHtml(
          src.ref
        )}</a></td>
      </tr>
    `
      )
      .join("");
  }

  function renderMap() {
    const listEl = document.getElementById("map-places-list");
    listEl.innerHTML = data.places
      .map(
        (pl, idx) => `
      <button type="button" class="place-btn ${idx === 0 ? "active" : ""}" data-place-id="${escapeHtml(
          pl.id
        )}">
        <strong>${escapeHtml(pl.name)}</strong>
        <small>${escapeHtml(pl.summary)}</small>
        <span class="place-precision">${escapeHtml(pl.precision)}</span>
      </button>
    `
      )
      .join("");

    if (typeof L === "undefined") {
      document.getElementById("family-map").innerHTML =
        `<div style="padding:1.5rem;color:var(--muted);">Conecte-se à internet para visualizar o mapa interativo do OpenStreetMap.</div>`;
      return;
    }

    mapInstance = L.map("family-map").setView([-8.78, -35.65], 9);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; OpenStreetMap"
    }).addTo(mapInstance);

    data.places.forEach((pl) => {
      const linkedPeople = (pl.peopleIds || []).map(findPerson).filter(Boolean);
      const peopleBtns = linkedPeople
        .map(
          (p) =>
            `<button type="button" class="btn-link secondary" style="margin:2px 4px 2px 0;padding:2px 7px;font-size:12px;" data-popup-person="${escapeHtml(
              p.id
            )}">${escapeHtml(p.name)}</button>`
        )
        .join("");

      const marker = L.marker([pl.lat, pl.lng]).addTo(mapInstance);
      marker.bindPopup(`
        <div style="max-width:260px;font-family:inherit;">
          <strong>${escapeHtml(pl.name)}</strong><br/>
          <small style="color:#475569;">${escapeHtml(pl.precision)}</small>
          <p style="margin:6px 0;font-size:13px;">${escapeHtml(pl.summary)}</p>
          <div>${peopleBtns}</div>
        </div>
      `);
      markersById[pl.id] = marker;
    });

    mapInstance.on("popupopen", (ev) => {
      const popupEl = ev.popup.getElement();
      if (!popupEl) return;
      popupEl.querySelectorAll("[data-popup-person]").forEach((btn) => {
        btn.addEventListener("click", () => openPersonModal(btn.dataset.popupPerson));
      });
    });

    listEl.querySelectorAll(".place-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        listEl.querySelectorAll(".place-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const pl = data.places.find((x) => x.id === btn.dataset.placeId);
        if (pl && mapInstance && markersById[pl.id]) {
          mapInstance.setView([pl.lat, pl.lng], 11, { animate: true });
          markersById[pl.id].openPopup();
        }
      });
    });
  }

  function setActiveView(mode) {
    viewTreeBtn.classList.toggle("active", mode === "tree");
    viewCardsBtn.classList.toggle("active", mode === "cards");
    visualWrap.hidden = mode !== "tree";
    directoryWrap.hidden = mode !== "cards";
  }

  viewTreeBtn.addEventListener("click", () => setActiveView("tree"));
  viewCardsBtn.addEventListener("click", () => setActiveView("cards"));

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderGenerationCards();
  });

  branchButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      branchButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeBranch = btn.dataset.branch;
      renderGenerationCards();
    });
  });

  toggleSiblings.addEventListener("change", renderGenerationCards);

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  const navLinks = document.querySelectorAll(".nav-pill");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  document.getElementById("stat-people").textContent = String(data.people.length);
  document.getElementById("stat-sources").textContent = String(data.primarySources.length);
  document.getElementById("dir-count").textContent = String(data.people.length);

  renderTreeSection();
  renderGenerationCards();
  renderStories();
  renderMap();
  renderTimeline();
  renderResearch();
})();
