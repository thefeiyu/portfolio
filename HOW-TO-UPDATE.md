# Updating your site

All text lives in content.js. You rarely need to touch index.html, style.css, or app.js.

Add a project: in content.js, copy one whole { ... } block inside `projects: [ ... ]`,
paste it, and edit it. Give it a unique `slug`. Order in the list = order on the site.

Add photos: put them in assets/, then use "assets/photo.jpg" for `cover` or in a
section's `images: [{ src: "assets/photo.jpg", caption: "..." }]`. Keep images under ~500 KB.

New resume: replace assets/Feiyu_Wu_Resume.pdf (same file name) and update `resume` in content.js.

Bump `updated` at the top of content.js; it shows in the footer.

Preview: double-click index.html. Publish: commit and push to GitHub.

Add a race result: in content.js, under `motorsports` > `achievements`, copy a line like
{ year: "2025", title: "P2, Series Round 3", detail: "" }, and keep newest first.

Add a CAD model: export a .glb (for the 3D viewer), a render image, and a STEP file.
Put them in assets/cad/, then copy an entry under `cad` in content.js and give it a unique `slug`.
Each model gets its own page. Add `sections` (headings, text, photos) the same way as projects,
e.g. photos of the part in use. `hidden: true` hides a model or project without deleting it.
Keep .glb files under ~10 MB so they load quickly.

## Onboard laps

Laps live in content.js under motorsports > onboards > laps.
Copy an existing lap block and change: slug, sim, car, class, track, time, date, cams.
Use the exact names the sim uses (e.g. "Mercedes-AMG GT4").
The first cam in the list is the default view (put cockpit first when you have it).

New filter: give laps the new field (e.g. layout: "Grand Prix" or tags: ["night", "rain"])
and add the field name to that page's filters list. Done.

Videos go in assets/onboards/<slug>/. Every cam of one lap must be trimmed to the same
start so switching stays in sync; send Claude the raw recordings and it will trim, sync
and compress them.

Note: GitHub's website only accepts files up to 25 MB. Onboard videos (~40 MB each) need
GitHub Desktop (or git), which allows up to 100 MB per file. GitHub Pages sites are
limited to about 1 GB total, so move videos to external storage once you have many laps;
then put the full URL in src.

## PDF download

The "↓ pdf" button (top bar, every page) and "Portfolio PDF" (home and contact pages) open a
page picker. Visitors tick the pages they want, then the browser's print window opens: choose
"Save as PDF". Every project, CAD model and new page shows up in the picker automatically.
Onboard/video pages are left out. Your last selection is remembered in your browser, so you
can set up your "application" selection once.
