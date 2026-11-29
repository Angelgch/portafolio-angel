/* Renderiza la web a partir de data.js. No necesitas tocar este archivo. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v = "") =>
    String(v).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const norm = (s) =>
    String(s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  const byNewest = (a, b) =>
    (b.featured ? 1 : 0) - (a.featured ? 1 : 0) ||
    String(b.date || "").localeCompare(String(a.date || ""));

  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    gmail:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4.2l-8 5-8-5V6l8 5 8-5v2.2z"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0012.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 005.69 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.48-8.41z"/></svg>',
  };

  /* ---------- Portada / contacto / header ---------- */
  function renderProfile() {
    const p = PROFILE;
    document.title = `${p.shortName} — Portafolio ${p.title}`;
    $("#brand").textContent = p.shortName;
    $("#kicker").textContent = p.kicker;
    $("#title").textContent = p.title;
    $("#intro").textContent = p.intro;
    $("#contact-text").textContent = p.contactText;
    $("#footer-left").textContent =
      `© ${new Date().getFullYear()} ${p.name} · Portafolio Web`;
    $("#footer-right").textContent = p.footer;
    const photo = $("#photo");
    const initials = p.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("");
    photo.textContent = initials;
    if (p.photo) {
      const img = new Image();
      img.alt = `Retrato de ${p.name}`;
      img.onload = () => {
        photo.textContent = "";
        photo.appendChild(img);
      };
      img.src = p.photo;
    }
    const soc = (href, key, label, cls = "") =>
      `<a class="icon-btn ${cls}" href="${esc(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} aria-label="${label}" title="${label}">${ICONS[key]}</a>`;
    $("#socials").innerHTML =
      soc(p.github, "github", "GitHub") +
      soc(p.linkedin, "linkedin", "LinkedIn") +
      soc(`mailto:${p.email}`, "gmail", `Gmail: ${p.email}`) +
      soc(p.whatsapp, "whatsapp", `WhatsApp ${p.phoneDisplay}`);
    document.querySelectorAll("[data-cv]").forEach((a) => {
      a.href = p.cv;
      a.setAttribute("download", "");
    });
    $("#contact-links").innerHTML =
      `<a href="mailto:${esc(p.email)}"><span class="material-symbols-outlined">mail</span>${esc(p.email)}</a>
       <a href="${esc(p.whatsapp)}" target="_blank" rel="noopener noreferrer"><span class="material-symbols-outlined">chat</span>${esc(p.phoneDisplay)}</a>`;
    $("#cta-github").href = p.github;
    $("#cta-linkedin").href = p.linkedin;
  }

  /* ---------- Listas con buscador, filtros y "Ver más" ---------- */
  function list({ root, items, perPage, card, wrapClass, searchText, label }) {
    items = [...items].sort(byNewest);
    let filter = "Todos",
      query = "",
      shown = perPage;
    const counts = {};
    items.forEach((i) =>
      i.tags.forEach((t) => (counts[t] = (counts[t] || 0) + 1)),
    );
    const tags = [
      "Todos",
      ...Object.keys(counts)
        .sort((a, b) => counts[b] - counts[a])
        .slice(0, 12),
    ];
    const hasControls = items.length > perPage;

    root.innerHTML = `
      ${
        hasControls
          ? `<div class="controls">
        <label class="search"><span class="material-symbols-outlined">search</span><input type="search" placeholder="Buscar ${label}…" aria-label="Buscar ${label}"></label>
        <div class="chips" role="group" aria-label="Filtrar por tecnología"></div></div>`
          : ""
      }
      <div class="${wrapClass}" data-list></div>
      <p class="empty" data-empty hidden>No hay resultados con ese filtro.</p>
      <div class="more"><button class="btn" data-more type="button">Ver más</button></div>`;

    const box = $("[data-list]", root),
      more = $("[data-more]", root),
      empty = $("[data-empty]", root),
      chips = $(".chips", root);

    function draw() {
      const q = norm(query);
      const res = items.filter(
        (i) =>
          (filter === "Todos" || i.tags.includes(filter)) &&
          (!q || norm(searchText(i)).includes(q)),
      );
      box.innerHTML = res.slice(0, shown).map(card).join("");
      empty.hidden = res.length > 0;
      const left = res.length - shown;
      more.parentElement.hidden = left <= 0;
      more.textContent = `Ver más (${Math.min(left, perPage)} de ${left})`;
      if (chips)
        chips.innerHTML = tags
          .map(
            (t) =>
              `<button type="button" class="chip ${t === filter ? "on" : ""}" data-tag="${esc(t)}" aria-pressed="${t === filter}">${esc(t)}</button>`,
          )
          .join("");
    }
    more.onclick = () => {
      shown += perPage;
      draw();
    };
    if (hasControls) {
      $("input", root).oninput = (e) => {
        query = e.target.value;
        shown = perPage;
        draw();
      };
      chips.onclick = (e) => {
        const b = e.target.closest("[data-tag]");
        if (b) {
          filter = b.dataset.tag;
          shown = perPage;
          draw();
        }
      };
    }
    draw();
  }

  const tagHtml = (arr, cls = "tag") =>
    arr.map((t) => `<span class="${cls}">${esc(t)}</span>`).join("");
  const linkOk = (u) => u && u !== "";

  const featuredCard = (p) => `
    <article class="card featured">
      <div class="featured-top">
        <div class="shot">${p.image ? `<img src="${esc(p.image)}" alt="Captura de ${esc(p.title)}" loading="lazy">` : '<span class="material-symbols-outlined" style="font-size:48px">image</span>'}</div>
        <div class="featured-info">
          <header><span class="label">Full stack · ${esc(p.category)}</span><h3 class="t-head">${esc(p.title)}</h3></header>
          <div class="tags">${tagHtml(p.tags, "pill")}</div>
          <div class="row">
            ${linkOk(p.web) ? `<a class="btn btn-primary" href="${esc(p.web)}" target="_blank" rel="noopener noreferrer"><span class="material-symbols-outlined">open_in_new</span>Ver web</a>` : ""}
            ${linkOk(p.github) ? `<a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"><span class="material-symbols-outlined">code</span>GitHub</a>` : ""}
          </div>
        </div>
      </div>
      <div class="explain">
        <div><h4>Qué hace</h4><p class="muted">${esc(p.does)}</p></div>
        <div><h4>Qué problema resuelve</h4><p class="muted">${esc(p.solves)}</p></div>
        <div><h4>Qué usaste</h4><p class="muted">${esc(p.used)}</p></div>
      </div>
    </article>`;

  const miniCard = (p) => `
    <article class="card mini">
      <div class="mini-body">
        <header><span class="label-sm">${esc(p.type || "Proyecto")}</span><h3 class="t-title">${esc(p.title)}</h3></header>
        <p class="muted">${esc(p.description)}</p>
        <div class="tags" style="padding-top:4px">${tagHtml(p.tags)}</div>
      </div>
      <footer>
        ${linkOk(p.demo) ? `<a class="link main" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer"><span class="material-symbols-outlined">open_in_new</span>Demo</a>` : ""}
        ${linkOk(p.github) ? `<a class="link ${linkOk(p.demo) ? "" : "main"}" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"><span class="material-symbols-outlined">code</span>GitHub</a>` : ""}
      </footer>
    </article>`;

  function renderSkills() {
    $("#skills").innerHTML = SKILLS.map(
      (s) => `
      <article class="card skill"><header class="skill-head"><span class="material-symbols-outlined">${esc(s.icon)}</span><h3 class="t-title">${esc(s.group)}</h3></header>
      <div class="tags">${tagHtml(s.items, "pill")}</div></article>`,
    ).join("");
  }

  function renderCerts() {
    let shown = SETTINGS.certsPerPage;
    const box = $("#certs"),
      more = $("#certs-more");
    const certs = [...CERTIFICATIONS].sort((a, b) =>
      String(b.year).localeCompare(String(a.year)),
    );
    const draw = () => {
      box.innerHTML = certs
        .slice(0, shown)
        .map(
          (c) => `
        <article class="card cert"><div><span class="year">${esc(c.year)}</span><h3 class="t-title" style="font-size:16px;line-height:24px;font-family:var(--f-body)">${esc(c.name)}</h3><p class="muted">${esc(c.issuer)}</p></div>
        <footer>${linkOk(c.url) ? `<a class="link main" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer"><span>Verificar credencial</span><span class="material-symbols-outlined">open_in_new</span></a>` : ""}</footer></article>`,
        )
        .join("");
      more.parentElement.hidden = certs.length <= shown;
    };
    more.onclick = () => {
      shown += SETTINGS.certsPerPage;
      draw();
    };
    draw();
  }

  /* ---------- Tema claro/oscuro ---------- */
  function initTheme() {
    const root = document.documentElement,
      icon = $("#theme-icon");
    const sync = () =>
      (icon.textContent = root.classList.contains("dark")
        ? "light_mode"
        : "dark_mode");
    sync();
    $("#theme-toggle").onclick = () => {
      root.classList.toggle("dark");
      sync();
      try {
        localStorage.setItem(
          "portfolio-theme",
          root.classList.contains("dark") ? "dark" : "light",
        );
      } catch (e) {}
    };
  }

  /* ---------- Menú activo + botón subir ---------- */
  function initScroll() {
    const links = [...document.querySelectorAll(".nav a")],
      top = $("#to-top");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting)
            links.forEach((a) =>
              a.classList.toggle(
                "active",
                a.getAttribute("href") === "#" + e.target.id,
              ),
            );
        }),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    addEventListener(
      "scroll",
      () => top.classList.toggle("show", scrollY > 600),
      { passive: true },
    );
    top.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  }

  renderProfile();
  list({
    root: $("#featured"),
    items: FEATURED_PROJECTS,
    perPage: SETTINGS.featuredPerPage,
    card: featuredCard,
    wrapClass: "featured-list",
    searchText: (p) =>
      [p.title, p.category, p.tags.join(" "), p.does].join(" "),
    label: "proyectos",
  });
  list({
    root: $("#small"),
    items: SMALL_PROJECTS,
    perPage: SETTINGS.smallPerPage,
    card: miniCard,
    wrapClass: "grid c3",
    searchText: (p) =>
      [p.title, p.type, p.tags.join(" "), p.description].join(" "),
    label: "mini proyectos",
  });
  renderSkills();
  renderCerts();
  initTheme();
  initScroll();
})();
