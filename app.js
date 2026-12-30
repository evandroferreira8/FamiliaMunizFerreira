(function () {
  const data = window.FAMILY_DATA;
  if (!data) return;

  const treeContainer = document.getElementById("tree-generations");
  const diagramWrap = document.getElementById("tree-diagram-wrap");
  const diagramContainer = document.getElementById("tree-diagram");
  const viewDiagramBtn = document.getElementById("view-diagram-btn");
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

  let activeBranch = "all";
  let searchQuery = "";
  let mapInstance = null;
  const markersById = {};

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

  function renderDiagram() {
    const showSiblings = toggleSiblings.checked;
    const q = searchQuery.trim().toLowerCase();

    const cols = [
      { label: "1ª Geração", ids: ["evandro"] },
      { label: "2ª Geração", ids: ["socorro"] },
      {
        label: "3ª Geração",
        ids: showSiblings
          ? ["cicero", "josefa-irma", "maria-irma", "regina-irma", "maria-carmo"]
          : ["cicero", "maria-carmo"]
      },
      {
        label: "4ª Geração (Bisavós)",
        ids: ["manoel-augusto", "alexandrina", "joao-caetano", "josefa-muniz"]
      },
      {
        label: "5ª Geração (Trisavós)",
        ids: ["augusto-ferreira", "francisca-espirito-santo", "joaquim-leocadio", "josefa-leocadio", "maria-josefa"]
      },
      {
        label: "6ª Geração (Tetravós)",
        ids: ["jose-calorindo", "honoria-souza", "pedro-flor", "maria-francisca-conc"]
      }
    ];

    diagramContainer.innerHTML = cols
      .map((col, colIdx) => {
        const nodesHtml = col.ids
          .map((id) => {
            const p = data.people.find((item) => item.id === id);
            if (!p) return "";
            const ok = matchesFilter(p, q, showSiblings);
            return `
              <button type="button" class="diag-node branch-${escapeHtml(p.branch)} ${p.isSibling ? "is-sibling" : ""} ${ok ? "" : "is-dimmed"}" data-person-id="${escapeHtml(p.id)}">
                <strong>${escapeHtml(p.name)}</strong>
                <small>${escapeHtml(p.role)} · ${escapeHtml(p.dates)}</small>
              </button>
            `;
          })
          .join("");

        const extraHint =
          colIdx === 4
            ? `<div class="diag-spacer">Pai de João Caetano não declarado em registro</div>`
            : "";

        return `
          <div class="diag-col">
            <div class="diag-col-label">${escapeHtml(col.label)}</div>
            ${nodesHtml}
            ${extraHint}
          </div>
        `;
      })
      .join("");

    diagramContainer.querySelectorAll(".diag-node").forEach((btn) => {
      btn.addEventListener("click", () => openPersonModal(btn.dataset.personId));
    });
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
          <small style="color:#655b50;">${escapeHtml(pl.precision)}</small>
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
