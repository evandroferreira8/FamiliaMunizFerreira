(function () {
  const data = window.FAMILY_DATA;
  const treeContainer = document.getElementById("tree-generations");
  const diagramWrap = document.getElementById("tree-diagram-wrap");
  const treeStage = document.getElementById("tree-stage");
  const treeCanvas = document.getElementById("tree-canvas");
  const treeLines = document.getElementById("tree-lines");
  const treeNodes = document.getElementById("tree-nodes");
  const viewDiagramBtn = document.getElementById("view-diagram-btn");
  const viewCardsBtn = document.getElementById("view-cards-btn");
  const zoomInBtn = document.getElementById("zoom-in");
  const zoomOutBtn = document.getElementById("zoom-out");
  const zoomResetBtn = document.getElementById("zoom-reset");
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
    if (treeNodes) {
      treeNodes.innerHTML = `<p class="section-desc">Erro ao carregar <code>family-data.js</code>. Verifique se todos os arquivos do projeto foram publicados.</p>`;
    }
    return;
  }

  let activeBranch = "all";
  let searchQuery = "";
  let zoomScale = 1;
  let highlightedPersonId = null;
  const collapsedAncestors = new Set();
  let mapInstance = null;
  const markersById = {};

  // Explicit pedigree topology (child -> father / mother)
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

  // Fixed y-coordinates (in layout units) for clean hierarchical symmetry
  const TREE_LAYOUT = [
    { id: "evandro", col: 0, y: 390 },
    { id: "socorro", col: 1, y: 390 },
    { id: "cicero", col: 2, y: 205 },
    { id: "josefa-irma", col: 2, y: 315, siblingOf: "cicero" },
    { id: "maria-irma", col: 2, y: 405, siblingOf: "cicero" },
    { id: "regina-irma", col: 2, y: 495, siblingOf: "cicero" },
    { id: "maria-carmo", col: 2, y: 635 },
    { id: "manoel-augusto", col: 3, y: 120 },
    { id: "alexandrina", col: 3, y: 295 },
    { id: "joao-caetano", col: 3, y: 585 },
    { id: "josefa-muniz", col: 3, y: 700 },
    { id: "augusto-ferreira", col: 4, y: 45 },
    { id: "francisca-espirito-santo", col: 4, y: 165 },
    { id: "joaquim-leocadio", col: 4, y: 280 },
    { id: "josefa-leocadio", col: 4, y: 390 },
    { id: "maria-josefa", col: 4, y: 585 },
    { id: "jose-calorindo", col: 5, y: 105 },
    { id: "honoria-souza", col: 5, y: 215 },
    { id: "pedro-flor", col: 5, y: 530 },
    { id: "maria-francisca-conc", col: 5, y: 640 }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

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

  function isHiddenByCollapse(personId) {
    // Walk down to check if any descendant collapsed its ancestors
    for (const [childId, parentIds] of Object.entries(PEDIGREE_EDGES)) {
      if (parentIds.includes(personId)) {
        if (collapsedAncestors.has(childId) || isHiddenByCollapse(childId)) {
          return true;
        }
      }
    }
    return false;
  }

  function getAncestorChain(personId, acc = new Set()) {
    acc.add(personId);
    (PEDIGREE_EDGES[personId] || []).forEach((pid) => getAncestorChain(pid, acc));
    return acc;
  }

  function getDescendantChain(personId, acc = new Set()) {
    acc.add(personId);
    for (const [childId, parentIds] of Object.entries(PEDIGREE_EDGES)) {
      if (parentIds.includes(personId)) getDescendantChain(childId, acc);
    }
    return acc;
  }

  function renderDiagram() {
    const showSiblings = toggleSiblings.checked;
    const q = searchQuery.trim().toLowerCase();

    const CARD_W = 205;
    const CARD_H = 82;
    const COL_GAP = 62;
    const STEP_X = CARD_W + COL_GAP;
    const PAD_X = 16;
    const TOP_OFFSET = 46;
    const TOTAL_W = PAD_X * 2 + STEP_X * 5 + CARD_W + 24;
    const TOTAL_H = 815;

    treeCanvas.style.width = `${TOTAL_W}px`;
    treeCanvas.style.height = `${TOTAL_H}px`;
    treeNodes.style.width = `${TOTAL_W}px`;
    treeNodes.style.height = `${TOTAL_H}px`;
    treeLines.setAttribute("width", String(TOTAL_W));
    treeLines.setAttribute("height", String(TOTAL_H));
    treeLines.setAttribute("viewBox", `0 0 ${TOTAL_W} ${TOTAL_H}`);

    const colTitles = [
      "1ª Geração",
      "2ª Geração",
      "3ª · Avós",
      "4ª · Bisavós",
      "5ª · Trisavós",
      "6ª · Tetravós"
    ];

    const visibleNodes = new Map();
    TREE_LAYOUT.forEach((slot) => {
      const p = data.people.find((item) => item.id === slot.id);
      if (!p) return;
      if (slot.siblingOf && !showSiblings) return;
      if (isHiddenByCollapse(slot.id)) return;
      visibleNodes.set(slot.id, {
        ...slot,
        person: p,
        x: PAD_X + slot.col * STEP_X,
        y: TOP_OFFSET + slot.y
      });
    });

    const activeChain = highlightedPersonId
      ? new Set([
          ...getAncestorChain(highlightedPersonId),
          ...getDescendantChain(highlightedPersonId)
        ])
      : null;

    // Column Headers
    let nodesHtml = colTitles
      .map((label, idx) => {
        const x = PAD_X + idx * STEP_X;
        return `<div class="tree-col-title" style="left:${x}px;width:${CARD_W}px;">${escapeHtml(label)}</div>`;
      })
      .join("");

    // Render Nodes
    visibleNodes.forEach((node) => {
      const p = node.person;
      const filterMatch = matchesFilter(p, q, showSiblings);
      const chainMatch = !activeChain || activeChain.has(p.id);
      const dimmed = !filterMatch || !chainMatch;
      const isHighlight = activeChain && activeChain.has(p.id);
      const hasParents = (PEDIGREE_EDGES[p.id] || []).length > 0;
      const isCollapsed = collapsedAncestors.has(p.id);

      const toggleBtn = hasParents
        ? `<button type="button" class="node-toggle" data-toggle-id="${escapeHtml(p.id)}" title="${
            isCollapsed ? "Expandir antepassados" : "Recolher antepassados"
          }" aria-label="${isCollapsed ? "Expandir antepassados" : "Recolher antepassados"}">${
            isCollapsed ? "+" : "−"
          }</button>`
        : "";

      nodesHtml += `
        <div class="tree-node branch-${escapeHtml(p.branch)} ${p.isSibling ? "is-sibling" : ""} ${
        dimmed ? "is-dimmed" : ""
      } ${isHighlight ? "is-highlighted" : ""}" style="left:${node.x}px;top:${node.y}px;width:${CARD_W}px;min-height:${CARD_H}px;" data-person-id="${escapeHtml(
        p.id
      )}" role="button" tabindex="0">
          <div class="tree-node-head">
            <span class="tree-node-role">${escapeHtml(p.role)}</span>
            <span class="fs-id">${escapeHtml(p.fsId)}</span>
          </div>
          <strong>${escapeHtml(p.name)}</strong>
          <small>${escapeHtml(p.dates)}</small>
          ${toggleBtn}
        </div>
      `;
    });

    // Marriage badge between Manoel and Alexandrina
    if (visibleNodes.has("manoel-augusto") && visibleNodes.has("alexandrina")) {
      const m = visibleNodes.get("manoel-augusto");
      const a = visibleNodes.get("alexandrina");
      const midY = (m.y + a.y + CARD_H) / 2 - 11;
      nodesHtml += `<div class="marriage-pill" style="left:${m.x + 18}px;top:${midY}px;">Casamento: 02/04/1934 · Água Preta</div>`;
    }

    treeNodes.innerHTML = nodesHtml;

    // Draw SVG Bezier Curves
    let pathsHtml = "";
    Object.entries(PEDIGREE_EDGES).forEach(([childId, parentIds]) => {
      const child = visibleNodes.get(childId);
      if (!child) return;
      const startX = child.x + CARD_W;
      const startY = child.y + CARD_H / 2;

      parentIds.forEach((parentId) => {
        const parent = visibleNodes.get(parentId);
        if (!parent) return;
        const endX = parent.x;
        const endY = parent.y + CARD_H / 2;
        const ctrlOffset = (endX - startX) * 0.5;
        const highlighted = activeChain && activeChain.has(childId) && activeChain.has(parentId);
        const dimmed = activeChain && !highlighted;
        pathsHtml += `<path class="tree-link-path ${highlighted ? "is-highlighted" : ""} ${
          dimmed ? "is-dimmed" : ""
        }" d="M ${startX} ${startY} C ${startX + ctrlOffset} ${startY}, ${endX - ctrlOffset} ${endY}, ${endX} ${endY}" />`;
      });
    });

    // Dashed sibling links from Manoel & Alexandrina to Cícero's 3 sisters
    if (showSiblings && visibleNodes.has("manoel-augusto")) {
      const manoel = visibleNodes.get("manoel-augusto");
      ["josefa-irma", "maria-irma", "regina-irma"].forEach((sibId) => {
        const sib = visibleNodes.get(sibId);
        if (!sib) return;
        const sx = sib.x + CARD_W;
        const sy = sib.y + CARD_H / 2;
        const ex = manoel.x;
        const ey = manoel.y + CARD_H / 2;
        const ctrl = (ex - sx) * 0.5;
        pathsHtml += `<path class="tree-link-path is-sibling-link" d="M ${sx} ${sy} C ${sx + ctrl} ${sy}, ${
          ex - ctrl
        } ${ey}, ${ex} ${ey}" />`;
      });
    }

    treeLines.innerHTML = pathsHtml;

    // Bind events
    treeNodes.querySelectorAll(".tree-node").forEach((el) => {
      const pid = el.dataset.personId;
      el.addEventListener("click", (ev) => {
        if (ev.target.closest(".node-toggle")) return;
        highlightedPersonId = pid;
        renderDiagram();
        openPersonModal(pid);
      });
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          highlightedPersonId = pid;
          renderDiagram();
          openPersonModal(pid);
        }
      });
    });

    treeNodes.querySelectorAll(".node-toggle").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const tid = btn.dataset.toggleId;
        if (collapsedAncestors.has(tid)) collapsedAncestors.delete(tid);
        else collapsedAncestors.add(tid);
        renderDiagram();
      });
    });

    applyZoom();
  }

  function applyZoom() {
    treeCanvas.style.transform = `scale(${zoomScale})`;
    zoomResetBtn.textContent = `${Math.round(zoomScale * 100)}%`;
  }

  function renderTree() {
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
          <button type="button" class="person-card branch-${escapeHtml(p.branch)} ${p.isSibling ? "is-sibling" : ""}" data-person-id="${escapeHtml(p.id)}">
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

    renderDiagram();
  }

  function openPersonModal(personId) {
    const person = data.people.find((p) => p.id === personId);
    if (!person) return;

    const parentsHtml = person.parents?.length
      ? `<div><strong>Pais:</strong> ${person.parents.map(escapeHtml).join(" e ")}</div>`
      : "";
    const spouseHtml = person.spouse
      ? `<div><strong>Cônjuge / Parceria:</strong> ${escapeHtml(person.spouse)}</div>`
      : "";
    const siblingsHtml = person.siblings?.length
      ? `<div><strong>Irmãos documentados:</strong> ${person.siblings.map(escapeHtml).join(" · ")}</div>`
      : "";

    const linksHtml = (person.sources || [])
      .map(
        (s) =>
          `<a class="btn-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.label)}</a>`
      )
      .join("");

    modalBody.innerHTML = `
      <span class="role-tag">${escapeHtml(person.role)} · ${escapeHtml(person.fsId)}</span>
      <h2 id="modal-name" style="margin-top:0.55rem;margin-bottom:0.4rem;">${escapeHtml(person.name)}</h2>
      <p style="margin-top:0;color:var(--muted);">${escapeHtml(person.bio)}</p>
      <div class="modal-detail-list">
        <div><strong>Datas:</strong> ${escapeHtml(person.dates)}</div>
        <div><strong>Locais:</strong> ${escapeHtml(person.places)}</div>
        <div><strong>Perfil / Ocupação:</strong> ${escapeHtml(person.occupation)}</div>
        ${parentsHtml}
        ${spouseHtml}
        ${siblingsHtml}
      </div>
      <div class="modal-links">${linksHtml}</div>
    `;
    modal.hidden = false;
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    highlightedPersonId = null;
    renderDiagram();
  }

  function renderStories() {
    storyGrid.innerHTML = data.stories
      .map(
        (s) => `
      <article class="story-card">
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
        <td><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener">${escapeHtml(src.ref)}</a></td>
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
      <button type="button" class="place-btn ${idx === 0 ? "active" : ""}" data-place-id="${escapeHtml(pl.id)}">
        <strong>${escapeHtml(pl.name)}</strong>
        <small>${escapeHtml(pl.summary)}</small>
        <span class="place-precision">${escapeHtml(pl.precision)}</span>
      </button>
    `
      )
      .join("");

    if (typeof L === "undefined") {
      document.getElementById("family-map").innerHTML =
        `<div style="padding:1.5rem;color:var(--muted);">Não foi possível carregar o mapa interativo offline. Conecte-se à internet para visualizar os pinos do OpenStreetMap.</div>`;
      return;
    }

    mapInstance = L.map("family-map").setView([-8.8, -35.68], 10);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; OpenStreetMap"
    }).addTo(mapInstance);

    data.places.forEach((pl) => {
      const linkedPeople = (pl.peopleIds || [])
        .map((id) => data.people.find((p) => p.id === id))
        .filter(Boolean);
      const peopleBtns = linkedPeople
        .map(
          (p) =>
            `<button type="button" class="btn-link secondary" style="margin:2px 4px 2px 0;padding:2px 7px;font-size:12px;" data-popup-person="${escapeHtml(p.id)}">${escapeHtml(p.name)}</button>`
        )
        .join("");

      const marker = L.marker([pl.lat, pl.lng]).addTo(mapInstance);
      marker.bindPopup(`
        <div style="max-width:260px;font-family:inherit;">
          <strong>${escapeHtml(pl.name)}</strong><br/>
          <small style="color:#4b5563;">${escapeHtml(pl.precision)}</small>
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
          mapInstance.setView([pl.lat, pl.lng], 12, { animate: true });
          markersById[pl.id].openPopup();
        }
      });
    });
  }

  // Event listeners
  viewDiagramBtn.addEventListener("click", () => {
    viewDiagramBtn.classList.add("active");
    viewCardsBtn.classList.remove("active");
    diagramWrap.hidden = false;
    treeContainer.hidden = true;
  });

  viewCardsBtn.addEventListener("click", () => {
    viewCardsBtn.classList.add("active");
    viewDiagramBtn.classList.remove("active");
    diagramWrap.hidden = true;
    treeContainer.hidden = false;
  });

  zoomInBtn.addEventListener("click", () => {
    zoomScale = Math.min(1.35, +(zoomScale + 0.12).toFixed(2));
    applyZoom();
  });

  zoomOutBtn.addEventListener("click", () => {
    zoomScale = Math.max(0.6, +(zoomScale - 0.12).toFixed(2));
    applyZoom();
  });

  zoomResetBtn.addEventListener("click", () => {
    zoomScale = 1;
    applyZoom();
    if (treeStage) treeStage.scrollTo({ left: 0, top: 0, behavior: "smooth" });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderTree();
  });

  branchButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      branchButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeBranch = btn.dataset.branch;
      renderTree();
    });
  });

  toggleSiblings.addEventListener("change", renderTree);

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
  renderTree();
  renderStories();
  renderMap();
  renderTimeline();
  renderResearch();
})();
