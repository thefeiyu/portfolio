/* Renders everything in content.js. You shouldn't need to edit this file to add projects. */
(function () {
  "use strict";
  const S = window.SITE;
  S.projects = (S.projects || []).filter((p) => !p.hidden);   // hidden: true removes a project everywhere
  const slugify = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  S.cad = (S.cad || []).filter((m) => !m.hidden);
  S.cad.forEach((m) => { m.slug = m.slug || slugify(m.title); });
  const page = document.getElementById("page");
  const dir = document.getElementById("dir");
  const pathEl = document.getElementById("path");
  const block = document.getElementById("titleblock");
  const dirToggle = document.getElementById("dirToggle");
  const themeToggle = document.getElementById("themeToggle");

  const list = (arr, fn) => (arr || []).map(fn).join("");
  const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;

  /* ---------- the "files" on the site ---------- */
  const views = [
    { id: "readme", file: "readme.md", title: S.name, render: readme },
    { id: "resume", file: "resume.md", title: "Resume", render: resume },
    { id: "projects", file: "projects/", title: "Projects", render: projectIndex },
    ...S.projects.map((p) => ({
      id: "projects/" + p.slug, file: "projects/" + p.slug + ".md",
      title: p.title, parent: "projects", render: () => project(p),
    })),
    ...(S.cad.length ? [
      { id: "cad", file: "cad/", title: "CAD", render: cadIndex },
      ...S.cad.map((m) => ({
        id: "cad/" + m.slug, file: "cad/" + m.slug + ".md",
        title: m.title, parent: "cad", render: () => cadPage(m), after: () => setupCad(m),
      })),
    ] : []),
    { id: "publications", file: "publications.md", title: "Publications", render: publications },
    ...(S.motorsports ? [
      { id: "motorsports", file: "motorsports/", title: "Motorsports", render: motorsports },
      ...(S.motorsports.onboards || []).filter((o) => !o.hidden).map((o) => ({
        id: "motorsports/" + o.slug, file: "motorsports/" + o.slug + ".md",
        title: o.title, parent: "motorsports", render: () => onboards(o),
      })),
    ] : []),
    { id: "contact", file: "contact.md", title: "Contact", render: contact },
  ];

  /* ---------- directory tree ---------- */
  // Folders (projects/, cad/) collapse. The folder you're in opens automatically.
  const openFolders = new Set();
  function line(prefix, v, label, current) {
    return `<a href="#${v.id}" data-id="${v.id}"${v.id === current ? ' aria-current="page"' : ""}><span class="branch" aria-hidden="true">${prefix}</span>${label || v.file}</a>`;
  }
  // names in the tree drop ".md" and the trailing "/"
  const treeName = (v) => (v.parent ? v.id.split("/")[1] : v.file.replace(/\.md$|\/$/, ""));
  function buildDir(current) {
    const top = views.filter((v) => !v.parent);
    let html = `<div class="tree-root">~/</div>`;
    top.forEach((v, i) => {
      const last = i === top.length - 1;
      const kids = views.filter((k) => k.parent === v.id);
      if (!kids.length) { html += line(last ? "└─ " : "├─ ", v, treeName(v), current); return; }
      const open = openFolders.has(v.id);
      html += `<div class="folder-row">
        <span class="branch" aria-hidden="true">${last ? "└─ " : "├─ "}</span><a href="#${v.id}" data-id="${v.id}"${v.id === current ? ' aria-current="page"' : ""}>${treeName(v)}</a><button class="fold" type="button" data-folder="${v.id}"
          aria-expanded="${open}" aria-controls="kids-${v.id}" aria-label="${open ? "Collapse" : "Expand"} ${treeName(v)}">${open ? "−" : "+"}</button>
      </div>
      <div class="folder-kids" id="kids-${v.id}"${open ? "" : " hidden"}>${kids.map((k, j) =>
        line((last ? "   " : "│  ") + (j === kids.length - 1 ? "└─ " : "├─ "), k, treeName(k), current)).join("")}</div>`;
    });
    dir.innerHTML = html.replace(/>\s+</g, "><");   // the tree is whitespace-sensitive
  }
  let currentId = "readme";
  dir.addEventListener("click", (e) => {
    const btn = e.target.closest(".fold");
    if (!btn) return;
    const id = btn.dataset.folder;
    openFolders.has(id) ? openFolders.delete(id) : openFolders.add(id);
    buildDir(currentId);
    dir.querySelector(`[data-folder="${id}"]`).focus();
  });

  /* ---------- shared pieces ---------- */
  function linkRow() {
    const L = S.links;
    return `<ul class="links">
      <li><a class="btn" href="#resume">Resume</a></li>
      <li><a class="btn" href="mailto:${S.email}">Email</a></li>
      ${L.github ? `<li>${ext(L.github, "GitHub").replace("<a ", '<a class="btn" ')}</li>` : ""}
      ${L.linkedin ? `<li>${ext(L.linkedin, "LinkedIn").replace("<a ", '<a class="btn" ')}</li>` : ""}
    </ul>`;
  }
  function projectList(items) {
    return `<ul class="proj-list">${list(items, (p) => `
      <li><a class="proj-row${p.cover ? " has-thumb" : ""}" href="#projects/${p.slug}">
        ${p.cover ? `<img src="${p.cover}" alt="" loading="lazy">` : ""}
        <span class="proj-text">
          <span class="proj-title">${p.title}</span>
          <span class="meta">${p.dates}${p.status ? " / " + p.status : ""}</span>
          <span class="proj-summary">${p.summary}</span>
        </span>
      </a></li>`)}</ul>`;
  }
  function pubList() {
    return `<ol class="pubs">${list(S.publications, (p) => `
      <li><span class="pub-title">${p.title}</span>
      <span class="pub-authors">${p.authors.replace(S.authorName, `<strong>${S.authorName}</strong>`)}</span>
      <span class="meta">${p.venue}</span>${p.doi ? ` ${ext("https://doi.org/" + p.doi, "doi:" + p.doi)}` : ""}</li>`)}</ol>`;
  }
  function entry(title, place, sub, dates, bullets) {
    return `<section class="entry">
      <div class="entry-row"><h3>${title}</h3><span class="meta">${place || ""}</span></div>
      <div class="entry-row"><span class="entry-sub">${sub || ""}</span><span class="meta">${dates || ""}</span></div>
      ${bullets && bullets.length ? `<ul>${list(bullets, (b) => `<li>${b}</li>`)}</ul>` : ""}
    </section>`;
  }

  /* ---------- views ---------- */
  function readme() {
    const featured = S.projects.filter((p) => p.featured);
    return `
      <h1>${S.name}</h1>
      <p class="lede">${S.tagline}</p>
      <h2>about</h2>
      ${list(S.about, (p) => `<p>${p}</p>`)}
      ${featured.length ? `<h2>featured projects</h2>${projectList(featured)}<p><a href="#projects">See all projects</a></p>` : ""}
      ${S.motorsports && S.motorsports.sponsorship ? `<h2>motorsports</h2>
      <p>I race karts and sim, and I’m open to sponsorships. <a href="#motorsports">See achievements and sponsorship info</a>.</p>` : ""}
      <h2>links</h2>
      ${linkRow()}`;
  }

  function resume() {
    const R = S.resume;
    return `
      <div class="resume-head">
        <h1>resume</h1>
        <a class="btn btn-primary" href="${S.resumePdf}" download>Download PDF</a>
      </div>
      <p class="meta">${S.email} / ${S.location}</p>
      <h2>education</h2>
      ${list(R.education, (e) => entry(e.school, e.location, e.detail, e.dates, e.bullets))}
      <h2>experience</h2>
      ${list(R.experience, (e) => entry(e.org, e.location, e.role, e.dates, e.bullets))}
      <h2>skills</h2>
      <dl class="skills">${list(R.skills, (s) => `<dt>${s.group}</dt><dd>${s.items.join(", ")}</dd>`)}</dl>
      <h2>publications</h2>
      ${pubList()}
      <h2>activities</h2>
      ${list(R.activities, (a) => entry(a.org, a.location, a.role, a.dates, a.bullets))}
      <h2>interests</h2>
      <p>${R.interests}</p>`;
  }

  function projectIndex() {
    return `<h1>projects</h1><p class="lede">${S.projectsIntro}</p>${projectList(S.projects)}`;
  }

  // write-up sections: { heading, paragraphs, bullets, images }
  function sections(secs) {
    let n = 0;
    const figure = (im) => `<figure class="${im.wide ? "wide" : ""} ${im.fit === "contain" ? "contain" : ""}">
      <a href="${im.src}" target="_blank" rel="noopener" aria-label="Open full-size image"><img src="${im.src}" alt="${im.alt || im.caption || ""}" loading="lazy"></a>
      ${im.caption ? `<figcaption>fig. ${++n}: ${im.caption}</figcaption>` : ""}
    </figure>`;
    const figures = (ims) => !ims || !ims.length ? "" :
      ims.length === 1 ? figure(ims[0]) : `<div class="figs">${list(ims, figure)}</div>`;
    return list(secs, (s) => `
        <h2>${s.heading}</h2>
        ${list(s.paragraphs, (x) => `<p>${x}</p>`)}
        ${s.bullets ? `<ul>${list(s.bullets, (b) => `<li>${b}</li>`)}</ul>` : ""}
        ${figures(s.images)}`);
  }
  function pager(items, item, folder, label) {
    const i = items.indexOf(item);
    const prev = items[i - 1], next = items[i + 1];
    return `<nav class="pager" aria-label="${label}">
        <span>${prev ? `<a href="#${folder}/${prev.slug}">← ${prev.title}</a>` : ""}</span>
        <span>${next ? `<a href="#${folder}/${next.slug}">${next.title} →</a>` : ""}</span>
      </nav>`;
  }

  function project(p) {
    const models = S.cad.filter((m) => m.project === p.slug);
    return `
      <p class="crumb"><a href="#projects">projects/</a></p>
      <h1>${p.title}</h1>
      <p class="meta">${[p.dates, p.status, p.context].filter(Boolean).join(" / ")}</p>
      ${p.tags && p.tags.length ? `<ul class="tags">${list(p.tags, (t) => `<li>${t}</li>`)}</ul>` : ""}
      ${p.cover ? `<figure><img src="${p.cover}" alt="${p.coverAlt || ""}"></figure>` : ""}
      <p class="lede">${p.summary}</p>
      ${models.length ? `<ul class="links">${list(models, (m) => `<li><a class="btn" href="#cad/${m.slug}">View 3D model${models.length > 1 ? ": " + m.title : ""}</a></li>`)}</ul>` : ""}
      ${sections(p.sections)}
      ${p.log && p.log.length ? `<h2>build log</h2><dl class="log">${list(p.log, (l) => `<dt>${l.date}</dt><dd>${l.text}</dd>`)}</dl>` : ""}
      ${p.links && p.links.length ? `<h2>links</h2><ul>${list(p.links, (l) => `<li>${ext(l.url, l.label)}</li>`)}</ul>` : ""}
      ${pager(S.projects, p, "projects", "More projects")}`;
  }

  function sponsorMail() {
    const sp = S.motorsports.sponsorship;
    return `mailto:${S.email}?subject=${encodeURIComponent(sp.emailSubject || "Sponsorship inquiry")}`;
  }
  function motorsports() {
    const M = S.motorsports, sp = M.sponsorship;
    return `
      <h1>motorsports</h1>
      <p class="lede">${M.intro}</p>
      ${sp ? `<aside class="sponsor" aria-labelledby="sponsor-h">
        <h2 id="sponsor-h">open to sponsorships</h2>
        <p>${sp.text}</p>
        ${sp.offers ? `<ul>${list(sp.offers, (o) => `<li>${o}</li>`)}</ul>` : ""}
        <ul class="links">
          <li><a class="btn btn-primary" href="${sponsorMail()}">Email about sponsorship</a></li>
          ${sp.mediaKit ? `<li><a class="btn" href="${sp.mediaKit}" target="_blank" rel="noopener">Media kit (PDF)</a></li>` : ""}
        </ul>
      </aside>` : ""}
      ${groups(M.achievements)}`;
  }

  /* ---------- onboard videos ---------- */
  function video(v) {
    const player = v.youtube
      ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${v.youtube}" title="${v.title}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`
      : v.file ? `<div class="video"><video src="${v.file}" controls preload="metadata"${v.poster ? ` poster="${v.poster}"` : ""}></video></div>` : "";
    return `<section class="onboard">
      <h2>${v.title}</h2>
      <p class="meta">${[v.date, v.track, v.car].filter(Boolean).join(" / ")}</p>
      ${player}
      ${v.notes ? `<p>${v.notes}</p>` : ""}
    </section>`;
  }
  function onboards(o) {
    const vids = o.videos || [];
    return `<p class="crumb"><a href="#motorsports">motorsports/</a></p>
      <h1>${o.title.toLowerCase()}</h1>
      ${o.intro ? `<p class="lede">${o.intro}</p>` : ""}
      ${vids.length ? list(vids, video) : `<p class="empty">Onboard videos are on the way.</p>`}`;
  }
  function groups(ach) {
    if (!ach || !ach.length) return "";
    // supports grouped lists ({ group, items }) or a plain list of results
    const gs = ach[0].items ? ach : [{ group: "achievements", items: ach }];
    return list(gs, (g) => `<h2>${g.group.toLowerCase()}</h2>
      <dl class="log results">${list(g.items, (a) => `<dt>${a.year || ""}</dt><dd><strong>${a.title}</strong>${a.detail ? `<span class="meta result-detail">${a.detail}</span>` : ""}</dd>`)}</dl>`);
  }

  /* ---------- CAD models ---------- */
  // Google's <model-viewer>, loaded only when someone opens a 3D model
  const MODEL_VIEWER = "https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js";
  let viewerLoad = null;
  function loadViewer() {
    if (!viewerLoad) {
      viewerLoad = new Promise((resolve, reject) => {
        const tag = document.createElement("script");
        tag.type = "module";
        tag.src = MODEL_VIEWER;
        tag.onload = resolve;
        tag.onerror = () => { viewerLoad = null; reject(); };
        document.head.appendChild(tag);
      });
    }
    return viewerLoad;
  }
  function cadIndex() {
    return `<h1>cad</h1>
      <p class="lede">${S.cadIntro || "Models I’ve designed. Open one to rotate it in 3D or download the file."}</p>
      <ul class="cad-grid">${list(S.cad, (m) => `
        <li><a href="#cad/${m.slug}">
          <span class="cad-thumb">${m.poster ? `<img src="${m.poster}" alt="" loading="lazy">` : ""}</span>
          <span class="proj-title">${m.title}</span>
          <span class="meta">${[m.date, m.software].filter(Boolean).join(" / ")}</span>
        </a></li>`)}</ul>`;
  }
  function cadPage(m) {
    const proj = m.project && S.projects.find((p) => p.slug === m.project);
    const hasButtons = (m.downloads && m.downloads.length) || (m.links && m.links.length) || proj;
    return `
      <p class="crumb"><a href="#cad">cad/</a></p>
      <h1>${m.title}</h1>
      <p class="meta">${[m.date, m.software].filter(Boolean).join(" / ")}</p>
      ${m.tags && m.tags.length ? `<ul class="tags">${list(m.tags, (t) => `<li>${t}</li>`)}</ul>` : ""}
      <div class="cad-stage">
        ${m.poster ? `<img src="${m.poster}" alt="${m.posterAlt || "Render of " + m.title}">` : ""}
        ${m.model ? `<button class="btn btn-primary cad-load" type="button">View in 3D</button>` : ""}
      </div>
      ${m.model ? `<p class="meta cad-hint">In 3D: drag to rotate, scroll or pinch to zoom, right-drag or two-finger drag to pan.</p>` : ""}
      ${m.description ? `<p class="lede">${m.description}</p>` : ""}
      ${hasButtons ? `<ul class="links">
        ${list(m.downloads, (d) => `<li><a class="btn" href="${d.url}" download>Download ${d.label}</a></li>`)}
        ${proj ? `<li><a class="btn" href="#projects/${proj.slug}">Read the project write-up</a></li>` : ""}
        ${list(m.links, (l) => `<li>${ext(l.url, l.label).replace("<a ", '<a class="btn" ')}</li>`)}
      </ul>` : ""}
      ${sections(m.sections)}
      ${pager(S.cad, m, "cad", "More CAD models")}`;
  }
  function showModel(stage, m) {
    const btn = stage.querySelector(".cad-load");
    if (btn) { btn.disabled = true; btn.textContent = "Loading 3D model…"; }
    loadViewer().then(() => {
      const mv = document.createElement("model-viewer");
      mv.setAttribute("src", m.model);
      if (m.poster) mv.setAttribute("poster", m.poster);
      mv.setAttribute("alt", "Interactive 3D model of " + m.title);
      mv.setAttribute("camera-controls", "");
      mv.setAttribute("touch-action", "pan-y");
      mv.setAttribute("shadow-intensity", "1");
      mv.setAttribute("environment-image", "neutral");
      mv.setAttribute("exposure", "1");
      if (m.orientation) mv.setAttribute("orientation", m.orientation);
      if (m.autoRotate !== false && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        mv.setAttribute("auto-rotate", "");
        mv.setAttribute("auto-rotate-delay", "1500");
        mv.setAttribute("rotation-per-second", "12deg");
      }
      mv.setAttribute("shadow-softness", "1");
      mv.addEventListener("error", () => {
        stage.innerHTML = `<p class="cad-error">The 3D model couldn’t be loaded. Check that the file exists at ${m.model}.</p>`;
      });
      stage.innerHTML = "";
      stage.classList.add("live");
      stage.appendChild(mv);
    }).catch(() => {
      if (btn) { btn.disabled = false; btn.textContent = "Try loading 3D again"; }
      stage.insertAdjacentHTML("beforeend", `<p class="cad-error">The 3D viewer couldn’t load. Check your connection and try again.</p>`);
    });
  }
  function setupCad(m) {
    const stage = page.querySelector(".cad-stage");
    if (!stage || !m.model) return;
    if (!m.poster) { showModel(stage, m); return; }   // no image: load the 3D model right away
    stage.querySelector(".cad-load").addEventListener("click", () => {
      stage.querySelectorAll(".cad-error").forEach((e) => e.remove());
      showModel(stage, m);
    });
  }

  function publications() {
    return `<h1>publications</h1>${pubList()}`;
  }

  function contact() {
    return `<h1>contact</h1>
      <p class="lede">${S.contactNote}</p>
      <p><a href="mailto:${S.email}">${S.email}</a></p>
      <p class="meta">${S.location}</p>
      ${linkRow()}`;
  }

  /* ---------- title block (footer) ---------- */
  function titleBlock(v, idx) {
    const cells = [["drawn by", S.name], ["title", v.file], ["rev", S.updated], ["sheet", `${idx + 1} of ${views.length}`]];
    return list(cells, ([k, val]) => `<div class="tb-cell"><span class="tb-label">${k}</span><span class="tb-value">${val}</span></div>`);
  }

  /* ---------- routing ---------- */
  function route(moveFocus) {
    const id = decodeURIComponent(location.hash.slice(1)) || "readme";
    let idx = views.findIndex((v) => v.id === id);
    if (idx < 0) idx = 0;
    const v = views[idx];
    page.innerHTML = v.render();
    if (v.after) v.after();
    pathEl.textContent = "~/" + v.file;
    document.title = v.id === "readme" ? S.name : `${v.title} | ${S.name}`;
    currentId = v.id;
    if (v.parent) openFolders.add(v.parent);
    if (views.some((k) => k.parent === v.id)) openFolders.add(v.id);   // opening a folder's index expands it
    buildDir(v.id);
    block.innerHTML = titleBlock(v, idx);
    closeDir();
    if (moveFocus) { window.scrollTo(0, 0); page.focus({ preventScroll: true }); }
  }

  /* ---------- directory toggle (mobile) ---------- */
  function closeDir() {
    dir.classList.remove("open");
    dirToggle.setAttribute("aria-expanded", "false");
    dirToggle.textContent = "show directory";
  }
  dirToggle.addEventListener("click", () => {
    const open = !dir.classList.contains("open");
    dir.classList.toggle("open", open);
    dirToggle.setAttribute("aria-expanded", String(open));
    dirToggle.textContent = open ? "hide directory" : "show directory";
  });

  /* ---------- theme ---------- */
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    const other = t === "dark" ? "light" : "dark";
    themeToggle.textContent = other;
    themeToggle.setAttribute("aria-label", `Switch to ${other} theme`);
  }
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  setTheme(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  themeToggle.addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(t);
    try { localStorage.setItem("theme", t); } catch (e) {}
  });

  document.getElementById("skip").addEventListener("click", (e) => { e.preventDefault(); page.focus(); });

  route(false);
  window.addEventListener("hashchange", () => route(true));
})();
