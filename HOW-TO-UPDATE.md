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

## Onboard videos

In content.js, motorsports > onboards. Add a line to a page's videos list:
{ title: "Lap at Road America", date: "2026", track: "Road America", car: "Porsche 992 GT3 Cup", youtube: "VIDEO_ID", notes: "" },
YouTube (unlisted is fine) is best. GitHub limits files to 100 MB, so only use file: "assets/onboards/x.mp4" for short clips.
