// Run "node build.cjs" after editing work.js. The output can be served as-is.
const fs = require("node:fs");
const path = require("node:path");
const { name, title, projects, resume, email, location, bio } = require("./work.js");

const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const bold = (text) => escape(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const link = (item) =>
  typeof item === "string"
    ? escape(item)
    : `<a href="${escape(item.href)}">${escape(item.text || item.label)}</a>`;
const url = (p) => "projects/" + p.slug + "/index.html";

function page(route, heading, description, body) {
  const folder = path.join(__dirname, route);
  const base = route ? "../".repeat(route.split("/").length) : "./";
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(
    path.join(folder, "index.html"),
    `<!doctype html>
<html lang="en" data-tone="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <base href="${base}">
  <title>${escape(heading)}</title>
  <meta name="description" content="${escape(description)}">
  <meta property="og:title" content="${escape(heading)}">
  <meta property="og:description" content="${escape(description)}">
  <link rel="icon" href="assets/favicon.png">
  <link rel="preload" href="assets/Veniat-Regular-ZUYZ7K3H.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/Veniat-SemiBold-TJPQRO3J.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="gallery.css">
  <link rel="stylesheet" href="styles.css">
  <script defer src="work.js"></script>
  <script defer src="media.js"></script>
  <script defer src="start.js"></script>
</head>
<body>
  <div id="root">
    <div class="static-page">
      <header>
        <a href="index.html">${name}<br><span>${title}</span></a>
        <nav><a href="index.html">Work</a><a href="about/index.html">About</a><a href="resume/index.html">Resume</a></nav>
      </header>
      <main>${body}</main>
    </div>
  </div>
</body>
</html>
`,
  );
}

page(
  "",
  name + " — " + title,
  resume.summary,
  `<h1 class="sr-only">Selected work</h1><div class="static-grid">${projects
    .map(
      (project) =>
        `<a href="${url(project)}"><img src="${project.src}" alt="${escape(project.alt)}" loading="lazy"><strong>${project.title}</strong><span>${project.subtitle}</span></a>`,
    )
    .join("\n")}</div>`,
);

page(
  "about",
  "About — " + name,
  bio[0],
  `<article><img class="portrait" src="assets/ramona.webp" alt="${name}"><h1>Hi, I’m Ramona</h1><p>${title} · ${location}</p>
    ${bio.map((text) => `<p>${text}</p>`).join("")}
    ${link({ text: email, href: "mailto:" + email })} · <a href="resume/index.html">View my resume</a></article>`,
);

page(
  "resume",
  "Resume — " + name,
  resume.summary,
  `<article><h1>${name}</h1><p>${resume.contact.map(link).join(" · ")}</p><p>${resume.summary}</p>
    ${resume.experience
      .map(
        (job) => `<h2>${job.name} · ${job.when}</h2>
    ${job.roles
      .map(
        (r) => `<h3>${r.title} · ${r.team}</h3><p>${r.when}</p>
    <ul>${r.points.map((p) => `<li>${bold(p)}</li>`).join("")}</ul>`,
      )
      .join("")}`,
      )
      .join("")}
    ${resume.side
      .map(
        (s) =>
          `<h2>${s.head}</h2>${s.items
            .map((i) => `<p><strong>${i.title}</strong> · ${link(i.line)} ${i.small.join(" · ")}</p>`)
            .join("")}`,
      )
      .join("")}</article>`,
);

projects.forEach((p, index) => {
  const at = (step) => projects[(index + step + projects.length) % projects.length];
  const headline =
    p.key.line || (p.key.number ? p.key.number + " " + p.key.label : p.key.from + " " + p.key.to);
  page(
    "projects/" + p.slug,
    p.title + " — " + name,
    p.approach,
    `<article><p>${p.subtitle}</p><h1>${p.title}</h1>
    <img src="${p.src}" alt="${escape(p.alt)}"><h2>${headline}</h2>
    <p><strong>Problem</strong> ${bold(p.problem)}</p>
    <p><strong>Approach</strong> ${bold(p.approach)}</p>
    <p><strong>Impact</strong> ${bold(p.impact)}</p>
    ${p.screen ? `<a href="${p.screen}">View original screen</a>` : ""}
    ${p.video ? `<video controls playsinline src="${p.video}"></video>` : ""}
    ${[p.link, p.credit]
      .filter(Boolean)
      .map((c) => `<p>${link(c)}</p>`)
      .join("")}
    <nav><a href="${url(at(-1))}">‹ Previous</a><a href="index.html">All work</a><a href="${url(at(1))}">Next ›</a></nav></article>`,
  );
});

// WebGL can't upload adjacent file:// images as textures in Chromium.
// Only local file previews load this copy. Hosted pages use separate WebPs.
const textures = [
  ...projects.map((p) => p.src),
  "assets/ramona.webp",
  "assets/strap.png",
  "assets/badge.webp",
  "assets/badge-copied.webp",
  "assets/paper-754HOWD6.webp",
];
const offline = Object.fromEntries(
  textures.map((file) => {
    const type = path.extname(file).slice(1);
    const bytes = fs.readFileSync(path.join(__dirname, file));
    return [file, `data:image/${type};base64,${bytes.toString("base64")}`];
  }),
);
fs.writeFileSync(
  path.join(__dirname, "assets/offline.js"),
  "// Generated by build.cjs for file previews.\nportfolio.textures = " +
    JSON.stringify(offline) +
    ";\n",
);
