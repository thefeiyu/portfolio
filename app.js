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
    // note = short description in the PDF page picker; printable: false keeps a page out of it
    { id: "readme", file: "readme.md", title: S.name, render: readme, note: "about, featured projects" },
    { id: "resume", file: "resume.md", title: "Resume", render: resume },
    { id: "projects", file: "projects/", title: "Projects", render: projectIndex, note: "list of all projects" },
    ...S.projects.map((p) => ({
      id: "projects/" + p.slug, file: "projects/" + p.slug + ".md",
      title: p.title, parent: "projects", render: () => project(p),
    })),
    ...(S.cad.length ? [
      { id: "cad", file: "cad/", title: "CAD", render: cadIndex, note: "gallery of all models" },
      ...S.cad.map((m) => ({
        id: "cad/" + m.slug, file: "cad/" + m.slug + ".md",
        title: m.title, parent: "cad", render: () => cadPage(m), after: () => setupCad(m),
      })),
    ] : []),
    { id: "publications", file: "publications.md", title: "Publications", render: publications },
    ...(S.motorsports ? [
      { id: "motorsports", file: "motorsports/", title: "Motorsports", render: motorsports, note: "results, sponsorship" },
      // onboard pages are video, so they stay out of the PDF
      ...(S.motorsports.onboards || []).filter((o) => !o.hidden).flatMap((o) => [
        { id: "motorsports/" + o.slug, file: "motorsports/" + o.slug + ".md", printable: false,
          title: o.title, parent: "motorsports", render: () => onboards(o), after: () => setupOnboards(o) },
        // lap pages: reachable by link, not listed in the tree
        ...(o.laps || []).map((lap) => ({
          id: `motorsports/${o.slug}/${lap.slug}`, file: `motorsports/${o.slug}/${lap.slug}.md`, printable: false,
          title: `${lap.car}, ${lap.track}`, parent: "motorsports/" + o.slug,
          render: () => lapPage(o, lap), after: () => setupPlayer(lap),
        })),
      ]),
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
      <li><button class="btn" type="button" data-pdf aria-haspopup="dialog">Portfolio PDF</button></li>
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

  /* ---------- onboards: filterable lap list ---------- */
  const FIELD_LABELS = { sim: "Sim", car: "Car", class: "Class", track: "Track", kart: "Kart", time: "Time", date: "Date set" };
  const fieldLabel = (o, k) => (o.fields && o.fields[k]) || FIELD_LABELS[k] || k.charAt(0).toUpperCase() + k.slice(1);
  const valuesOf = (lap, k) => [].concat(lap[k] == null ? [] : lap[k]).filter((v) => v !== "");
  const lapSeconds = (t) => String(t || "").split(":").reduce((acc, p) => acc * 60 + parseFloat(p || 0), 0);
  const lapDate = (d) => {
    if (!d) return "";
    const x = new Date(d + "T12:00:00");
    return isNaN(x) ? d : x.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };
  const cell = (k, lap) => (k === "date" ? lapDate(lap.date) : valuesOf(lap, k).join(", "));
  const esc = (x) => String(x).replace(/"/g, "&quot;");
  const obState = {};   // per page: { filters: { key: Set }, sort: { key, dir } }, kept while you browse

  function onboards(o) {
    const laps = o.laps || [];
    return `<p class="crumb"><a href="#motorsports">motorsports/</a></p>
      <h1>${o.title.toLowerCase()}</h1>
      ${o.intro ? `<p class="lede">${o.intro}</p>` : ""}
      ${laps.length
        ? `<details class="ob-filter-box"><summary>Filters<span class="ob-active"></span></summary><div class="ob-filters"></div></details><div class="ob-results" aria-live="polite"></div>`
        : `<p class="empty">Onboard videos are on the way.</p>`}`;
  }
  function setupOnboards(o) {
    const laps = o.laps || [];
    if (!laps.length) return;
    const st = obState[o.slug] || (obState[o.slug] = { filters: {}, sort: { key: "date", dir: -1 } });
    const keys = o.filters || [];
    keys.forEach((k) => { st.filters[k] = st.filters[k] || new Set(); });
    const cols = o.columns || ["sim", "car", "track", "time", "date"];
    const fBox = page.querySelector(".ob-filters"), rBox = page.querySelector(".ob-results");
    const box = page.querySelector(".ob-filter-box"), activeTag = page.querySelector(".ob-active");
    box.open = !!st.open;                                  // starts closed; remembers while you browse
    box.addEventListener("toggle", () => { st.open = box.open; });
    const passes = (lap, skip) => keys.every((k) => k === skip || !st.filters[k].size || valuesOf(lap, k).some((v) => st.filters[k].has(v)));

    function draw() {
      const active = keys.some((k) => st.filters[k].size);
      const nActive = keys.reduce((n, k) => n + st.filters[k].size, 0);
      activeTag.textContent = nActive ? ` (${nActive} active)` : "";
      fBox.innerHTML = keys.map((k) => {
        const all = [...new Set(laps.flatMap((l) => valuesOf(l, k)))].sort((x, y) => String(x).localeCompare(String(y)));
        if (!all.length) return "";
        return `<div class="ob-facet"><span class="ob-facet-label">${fieldLabel(o, k)}</span><div class="chips">${all.map((v) => {
          const n = laps.filter((l) => passes(l, k) && valuesOf(l, k).includes(v)).length;
          const on = st.filters[k].has(v);
          return `<button type="button" class="chip" data-k="${k}" data-v="${esc(v)}" aria-pressed="${on}"${!n && !on ? " disabled" : ""}>${v}<span class="chip-n">${n}</span></button>`;
        }).join("")}</div></div>`;
      }).join("") + (active ? `<button type="button" class="ob-clear">Clear filters</button>` : "");

      const { key, dir } = st.sort;
      const rows = laps.filter((l) => passes(l)).sort((x, y) => {
        const a = key === "time" ? lapSeconds(x.time) : key === "date" ? (x.date || "") : cell(key, x).toLowerCase();
        const b = key === "time" ? lapSeconds(y.time) : key === "date" ? (y.date || "") : cell(key, y).toLowerCase();
        return (a < b ? -1 : a > b ? 1 : 0) * dir || lapSeconds(x.time) - lapSeconds(y.time);
      });
      rBox.innerHTML = `<p class="meta ob-count">${rows.length} of ${laps.length} lap${laps.length === 1 ? "" : "s"}</p>
        <table class="laps">
          <thead><tr>${cols.map((c) => `<th scope="col" aria-sort="${key === c ? (dir > 0 ? "ascending" : "descending") : "none"}"><button type="button" class="sort" data-sort="${c}">${fieldLabel(o, c)}${key === c ? (dir > 0 ? " ↑" : " ↓") : ""}</button></th>`).join("")}</tr></thead>
          <tbody>${rows.map((l) => `<tr>${cols.map((c, i) => `<td data-label="${fieldLabel(o, c)}" class="col-${c}">${i === 0 ? `<a class="row-link" href="#motorsports/${o.slug}/${l.slug}">${cell(c, l)}</a>` : cell(c, l)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
        ${rows.length ? "" : `<p class="empty">No laps match these filters.</p>`}`;
    }
    page.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip"), sort = e.target.closest(".sort");
      if (chip) {
        const set = st.filters[chip.dataset.k], v = chip.dataset.v;
        set.has(v) ? set.delete(v) : set.add(v);
        draw(); const again = page.querySelector(`.chip[data-k="${chip.dataset.k}"][data-v="${esc(v)}"]`); if (again) again.focus();
      } else if (e.target.closest(".ob-clear")) {
        keys.forEach((k) => st.filters[k].clear()); draw(); const f = page.querySelector(".chip"); if (f) f.focus();
      } else if (sort) {
        const k = sort.dataset.sort;
        st.sort = { key: k, dir: st.sort.key === k ? -st.sort.dir : (k === "date" ? -1 : 1) };
        draw(); page.querySelector(`.sort[data-sort="${k}"]`).focus();
      }
    });
    draw();
  }

  /* ---------- onboards: lap page with synced camera switching ---------- */
  // Every camera of a lap is trimmed to the same start, so switching just
  // means jumping the new camera to the current time and swapping it in.
  function lapPage(o, lap) {
    const cams = lap.cams || [];
    const facts = (o.columns || ["sim", "car", "track", "time", "date"]);
    const i = o.laps.indexOf(lap), prev = o.laps[i - 1], next = o.laps[i + 1];
    return `<p class="crumb"><a href="#motorsports">motorsports/</a><a href="#motorsports/${o.slug}">${o.slug}/</a></p>
      <h1>${lap.car}</h1>
      <dl class="lap-facts">${facts.map((k) => `<div class="fact-${k}"><dt>${fieldLabel(o, k)}</dt><dd>${cell(k, lap) || "–"}</dd></div>`).join("")}</dl>
      ${cams.length ? `
      <div class="cams" role="group" aria-label="Camera">${cams.map((c, n) => `<button type="button" class="cam-btn" data-cam="${n}" aria-pressed="${n === 0}">${c.name}<kbd>${n + 1}</kbd></button>`).join("")}</div>
      <div class="player" tabindex="-1">
        <div class="screens">${cams.map((c, n) => `<video class="screen${n === 0 ? " on" : ""}" src="${c.src}" preload="${n === 0 ? "auto" : "metadata"}" playsinline${n ? " muted" : ""}${lap.poster ? ` poster="${lap.poster}"` : ""} aria-label="${esc(c.name)} camera"${n ? ' aria-hidden="true"' : ""}></video>`).join("")}
          <button type="button" class="big-play" aria-label="Play">▶</button>
        </div>
        <div class="controls">
          <button type="button" class="ctl play" aria-label="Play">▶</button>
          <span class="clock meta"><span class="cur">0:00</span> / <span class="dur">0:00</span></span>
          <input type="range" class="scrub" min="0" max="100" step="0.01" value="0" aria-label="Seek">
          <button type="button" class="ctl mute" aria-label="Mute">🔊</button>
          <button type="button" class="ctl fs" aria-label="Fullscreen">⛶</button>
        </div>
      </div>
      <p class="meta player-hint">Keys: 1–${cams.length} switch camera, space play/pause, ← → skip 5 s, M mute, F fullscreen.</p>` : `<p class="empty">Video coming soon.</p>`}
      ${lap.notes ? `<p>${lap.notes}</p>` : ""}
      <nav class="pager" aria-label="More laps">
        <span>${prev ? `<a href="#motorsports/${o.slug}/${prev.slug}">← ${prev.car}, ${prev.track}</a>` : ""}</span>
        <span>${next ? `<a href="#motorsports/${o.slug}/${next.slug}">${next.car}, ${next.track} →</a>` : ""}</span>
      </nav>`;
  }

  const clockText = (t) => { t = Math.max(0, t || 0); const m = Math.floor(t / 60); return `${m}:${String(Math.floor(t % 60)).padStart(2, "0")}`; };
  function setupPlayer(lap) {
    const box = page.querySelector(".player");
    if (!box) return;
    const vids = [...box.querySelectorAll("video.screen")];
    const btns = [...page.querySelectorAll(".cam-btn")];
    const playBtn = box.querySelector(".play"), big = box.querySelector(".big-play"), muteBtn = box.querySelector(".mute");
    const scrub = box.querySelector(".scrub"), cur = box.querySelector(".cur"), dur = box.querySelector(".dur");
    let on = 0, muted = false, switching = false, raf = 0;
    const v = () => vids[on];

    const paint = () => {
      const a = v(); const d = a.duration || 0;
      if (!scrub.matches(":active")) scrub.value = d ? (a.currentTime / d) * 100 : 0;
      cur.textContent = clockText(a.currentTime); dur.textContent = clockText(d);
      const playing = !a.paused && !a.ended;
      playBtn.textContent = playing ? "❚❚" : "▶"; playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
      big.hidden = playing || a.currentTime > 0;
    };
    const loop = () => { paint(); raf = requestAnimationFrame(loop); };
    vids.forEach((x) => ["loadedmetadata", "play", "pause", "ended", "seeked"].forEach((ev) => x.addEventListener(ev, paint)));

    const toggle = () => { const a = v(); if (a.paused || a.ended) { a.play(); vids.forEach((x) => { if (x.preload !== "auto") x.preload = "auto"; }); } else a.pause(); };
    function switchTo(n) {
      if (n === on || n < 0 || n >= vids.length || switching) return;
      const a = vids[on], b = vids[n], wasPlaying = !a.paused && !a.ended;
      switching = true;
      btns.forEach((x, i) => x.setAttribute("aria-pressed", i === n));
      const finish = () => {
        if (!switching) return;
        b.classList.add("on"); b.removeAttribute("aria-hidden");
        a.classList.remove("on"); a.setAttribute("aria-hidden", "true");
        a.pause(); a.muted = true; b.muted = muted;
        on = n; switching = false; paint();
      };
      b.muted = true;
      b.currentTime = a.currentTime + (wasPlaying ? 0.06 : 0);   // small lead covers the seek
      b.addEventListener("seeked", function go() {
        b.removeEventListener("seeked", go);
        if (!wasPlaying) return finish();
        b.play().then(() => {
          if (b.requestVideoFrameCallback) b.requestVideoFrameCallback(() => { b.currentTime = Math.max(b.currentTime, a.currentTime); finish(); });
          else setTimeout(finish, 40);
        }).catch(finish);
      });
      setTimeout(finish, 2000);   // never get stuck if a seek event is missed
    }

    btns.forEach((x) => x.addEventListener("click", () => switchTo(+x.dataset.cam)));
    playBtn.addEventListener("click", toggle);
    big.addEventListener("click", toggle);
    vids.forEach((x) => x.addEventListener("click", toggle));
    scrub.addEventListener("input", () => { const a = v(); if (a.duration) a.currentTime = (scrub.value / 100) * a.duration; });
    muteBtn.addEventListener("click", () => { muted = !muted; v().muted = muted; muteBtn.textContent = muted ? "🔇" : "🔊"; muteBtn.setAttribute("aria-label", muted ? "Unmute" : "Mute"); });
    box.querySelector(".fs").addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (box.requestFullscreen) box.requestFullscreen();
      else if (v().webkitEnterFullscreen) v().webkitEnterFullscreen();   // iPhone: native player, single camera
    });
    const onKey = (e) => {
      if (e.target.closest("input, textarea, select") && e.target !== scrub) return;
      const k = e.key.toLowerCase();
      if (/^[1-9]$/.test(k)) { switchTo(+k - 1); e.preventDefault(); }
      else if (k === " " || k === "k") { if (e.target.closest("button")) return; toggle(); e.preventDefault(); }
      else if (k === "arrowright" && e.target !== scrub) { v().currentTime += 5; }
      else if (k === "arrowleft" && e.target !== scrub) { v().currentTime -= 5; }
      else if (k === "m") muteBtn.click();
      else if (k === "f") box.querySelector(".fs").click();
    };
    document.addEventListener("keydown", onKey);
    raf = requestAnimationFrame(loop);
    cleanup = () => { document.removeEventListener("keydown", onKey); cancelAnimationFrame(raf); vids.forEach((x) => x.pause()); };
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
  let cleanup = null;   // set by pages that add global listeners (the video player)
  function route(moveFocus) {
    if (cleanup) { cleanup(); cleanup = null; }
    const id = decodeURIComponent(location.hash.slice(1)) || "readme";
    let idx = views.findIndex((v) => v.id === id);
    if (idx < 0) idx = 0;
    const v = views[idx];
    page.innerHTML = v.render();
    if (v.after) v.after();
    pathEl.textContent = "~/" + v.file;
    document.title = v.id === "readme" ? S.name : `${v.title} | ${S.name}`;
    // lap pages aren't in the tree, so highlight the onboards page they belong to
    const up = views.find((p) => p.id === v.parent);
    const treeId = up && up.parent ? up.id : v.id;
    if (up && up.parent) openFolders.add(up.parent);
    currentId = treeId;
    if (v.parent) openFolders.add(v.parent);
    if (views.some((k) => k.parent === v.id)) openFolders.add(v.id);   // opening a folder's index expands it
    buildDir(treeId);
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

  /* ---------- save pages as PDF ---------- */
  // The "↓ pdf" button opens a page picker. The chosen pages are rendered one
  // after another into #print-root, and once their images have loaded the
  // browser's print window opens, where "Save as PDF" makes the file.
  // Real text and working links, unlike a screenshot-style PDF.
  const printRoot = document.getElementById("print-root");
  const printable = views.filter((v) => v.printable !== false);
  const SKIP_KEY = "pdfSkip";   // remembers pages you unticked (new pages start ticked)
  let skip = new Set();
  try { skip = new Set(JSON.parse(localStorage.getItem(SKIP_KEY) || "[]")); } catch (e) {}
  const siteUrl = /^https?:$/.test(location.protocol) ? location.origin + location.pathname.replace(/index\.html$/, "") : "";
  const bare = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  const dlg = document.createElement("dialog");
  dlg.className = "pdf-dialog";
  dlg.setAttribute("aria-labelledby", "pdf-h");
  document.body.appendChild(dlg);

  function pdfItem(v, label, note) {
    return `<li><label><input type="checkbox" name="page" value="${v.id}"${skip.has(v.id) ? "" : " checked"}>
      <span class="pdf-label">${label}${note ? `<span class="meta">${note}</span>` : ""}</span></label></li>`;
  }
  function buildPdfDialog() {
    const tree = printable.filter((v) => !v.parent).map((v) => {
      const kids = printable.filter((k) => k.parent === v.id);
      if (!kids.length) return pdfItem(v, v.file, v.note);
      return `<li class="pdf-group"><label><input type="checkbox" data-group="${v.id}"><span class="pdf-label">${v.file}</span></label>
        <ul>${pdfItem(v, "overview", v.note)}${list(kids, (k) => pdfItem(k, k.title))}</ul></li>`;
    }).join("");
    dlg.innerHTML = `<form method="dialog" class="pdf-form">
      <div class="pdf-head"><h2 id="pdf-h">save as pdf</h2><button class="btn pdf-x" value="cancel" aria-label="Close">×</button></div>
      <p class="pdf-hint">Choose the pages to include. Your browser’s print window opens next: set the destination to <strong>Save as PDF</strong>. Turning off “Headers and footers” gives a cleaner file.</p>
      <div class="pdf-bulk"><button type="button" class="pdf-link" data-all="1">select all</button><button type="button" class="pdf-link" data-all="0">clear</button></div>
      <ul class="pdf-tree">${tree}</ul>
      <div class="pdf-foot"><span class="meta pdf-count" aria-live="polite"></span>
        <button class="btn" value="cancel">Cancel</button>
        <button class="btn btn-primary pdf-go" value="save">Save PDF</button></div>
    </form>`;
  }
  const pageBoxes = (root) => [...(root || dlg).querySelectorAll('input[name="page"]')];
  function syncPdf() {
    dlg.querySelectorAll("[data-group]").forEach((g) => {
      const kids = pageBoxes(g.closest("li")), n = kids.filter((k) => k.checked).length;
      g.checked = n === kids.length;
      g.indeterminate = n > 0 && n < kids.length;
    });
    const n = pageBoxes().filter((b) => b.checked).length;
    dlg.querySelector(".pdf-count").textContent = `${n} page${n === 1 ? "" : "s"} selected`;
    dlg.querySelector(".pdf-go").disabled = !n;
  }
  dlg.addEventListener("change", (e) => {
    if (e.target.dataset.group) pageBoxes(e.target.closest("li")).forEach((k) => { k.checked = e.target.checked; });
    syncPdf();
  });
  dlg.addEventListener("click", (e) => {
    const all = e.target.closest("[data-all]");
    if (all) { pageBoxes().forEach((k) => { k.checked = all.dataset.all === "1"; }); syncPdf(); }
    if (e.target === dlg) dlg.close();   // click on the dimmed backdrop
  });
  dlg.addEventListener("submit", (e) => {
    if (e.submitter && e.submitter.value === "cancel") return;   // Cancel and × just close
    e.preventDefault();
    const boxes = pageBoxes();
    skip = new Set(boxes.filter((k) => !k.checked).map((k) => k.value));
    try { localStorage.setItem(SKIP_KEY, JSON.stringify([...skip])); } catch (err) {}
    const ids = boxes.filter((k) => k.checked).map((k) => k.value);
    if (ids.length) makePdf(printable.filter((v) => ids.includes(v.id)));
  });

  function letterhead() {
    const L = S.links;
    const bits = [
      `<a href="mailto:${S.email}">${S.email}</a>`, S.location,
      L.github && ext(L.github, bare(L.github)), L.linkedin && ext(L.linkedin, bare(L.linkedin)),
      siteUrl && ext(siteUrl, bare(siteUrl)),
    ].filter(Boolean);
    return `<header class="print-head"><strong>${S.name}</strong><span class="meta">${bits.join(" / ")}</span></header>`;
  }
  let titleBeforePrint = "";
  function makePdf(pages) {
    const go = dlg.querySelector(".pdf-go");
    printRoot.innerHTML = (letterhead() + list(pages, (v) => `<article class="page print-page">${v.render()}
      ${siteUrl ? `<p class="meta print-url">Online: ${ext(siteUrl + "#" + v.id, bare(siteUrl) + "/#" + v.id)}</p>` : ""}</article>`))
      .replace(/ loading="lazy"/g, "");   // every image must be loaded before printing
    go.disabled = true; go.textContent = "Preparing…";
    const imgs = [...printRoot.querySelectorAll("img")];
    const loaded = Promise.all(imgs.map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; })));
    const timeout = new Promise((r) => setTimeout(r, 12000));   // don't wait forever on a slow image
    Promise.race([loaded, timeout]).then(() => {
      go.textContent = "Save PDF";
      dlg.close();
      titleBeforePrint = document.title;
      // most browsers use the page title as the PDF's file name
      const one = pages.length === 1 && pages[0].id !== "readme";
      document.title = `${S.name} - ${one ? pages[0].title : "Portfolio"}`;
      document.body.classList.add("printing");
      setTimeout(() => window.print(), 60);
    });
  }
  window.addEventListener("afterprint", () => {
    if (!document.body.classList.contains("printing")) return;
    document.body.classList.remove("printing");
    document.title = titleBeforePrint;
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-pdf]")) return;
    buildPdfDialog(); syncPdf();
    if (dlg.showModal) dlg.showModal(); else makePdf(printable);   // very old browsers: everything
  });

  document.getElementById("skip").addEventListener("click", (e) => { e.preventDefault(); page.focus(); });

  route(false);
  window.addEventListener("hashchange", () => route(true));
})();
