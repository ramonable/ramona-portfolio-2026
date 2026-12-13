// Render with node tools/artwork.cjs assist-me-home assist-me-tour assist-me-search
// These are condensed illustrations of the states in projects/assist-me/demo.
module.exports = ({ box, icon, arrow, float }) => {
  const glyphs = {
    arrow,
    close: "M5 5l14 14M19 5 5 19",
    search: "M16 16l6 6M10 2a8 8 0 1 1 0 16 8 8 0 1 1 0-16",
    down: "M5 9l7 7 7-7",
    upRight: "M5 19 19 5M6 5h13v13",
    tour: "M4 21v-18M4 4c5-5 11 5 16 0v10c-5 5-11-5-16 0",
    doc: "M5 2h10l4 4v16H5zM14 2v6h5M9 12h6M9 16h6",
    book: "M2 4c4-1 7-.5 10 1.5C15 3.5 18 3 22 4v15c-4-1-7-.5-10 1.5C9 18.5 6 18 2 19zM12 5.5v15",
    menu: "M3 6h18M3 12h18M3 18h18",
    plus: "M4 12h16M12 4v16",
    help: "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20M9 9a3 3 0 1 1 4 3l-1 1v1m0 3h.1",
    upload: "M3 16v5h18v-5M12 16V2M6 8l6-6 6 6",
    file: "M5 2h10l4 4v16H5zM14 2v6h5M8 11h8v7H8zM12 11v7M8 14.5h8",
  };
  const mark = (name, size = 22, stroke = 1.6) =>
    icon(glyphs[name], size, "currentColor", "none", stroke);
  const layer = (x, y, w, h, rotateY, rotateZ, style, content) =>
    box(
      x,
      y,
      w,
      h,
      `transform:perspective(1900px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg);${style}`,
      content,
    );
  const workspace = `border-radius:18px;overflow:hidden;background:#fff;${float}`;
  const purple = `color:white;border-radius:18px;background:linear-gradient(110deg,#6929c4,#8a3ffc);
    box-shadow:0 5px #491d8b,5px 23px 32px -3px #17053560,inset 0 1px 1px #ffffff35;`;
  const base = `<style>
    @font-face{font-family:Plex;font-style:italic;src:url("projects/assist-me/demo/fonts/IBMPlexSans-Italic-Latin1.woff2")}
    .row,.ui-bar,.field,.help-card,.section,.support,.focus,.project-tabs,.quick{display:flex;align-items:center}
    .row{justify-content:space-between}
    .ui-bar{height:48px;color:#f4f4f4;font-size:17px;background:#161616;gap:19px;padding:0 24px}
    .ui-bar .field{width:348px;height:100%;font-size:15px;margin-left:18px;color:#b6b6b6;background:#2b2b2d}
    .field{gap:12px;padding:0 16px;background:#363638;color:#c6c6c6;border-bottom:1px solid #69696c;height:57px;font-size:22px}
    .intro i{font-size:33px}
    .intro p{color:#d0d0d2;margin:13px 0 24px;font-size:19px;line-height:1.36;width:345px;text-wrap:balance}
    .section{font-size:22px;gap:13px;height:53px}
    .help-card{gap:17px;background:#363638;padding:0 19px;min-height:98px;line-height:1.22;font-size:22px;text-wrap:balance}
    .help-card+.help-card{margin-top:10px}
    .round{display:grid;place-items:center;flex:none;width:48px;height:48px;background:#8a3ffc;border-radius:50%}
    .help-card small{display:block;font-size:17px;margin-top:5px;color:#dedee1}
    .support{gap:15px;color:#82b2ff;font-size:22px;padding-top:22px;border-top:1px solid #39393b}
    .focus{gap:23px;padding:0 32px;height:100%;font-size:34px;line-height:1.2}
    .focus .round{background:#ffffff29;width:76px;height:76px}
    .focus small{display:block;color:#f1e9ff;font-size:22px;margin-top:5px}
    .focus>svg:last-child{margin-left:auto}
    .project-tabs{height:53px;gap:12px;padding-left:19px;border-bottom:1px solid #d6d6d6}
    .project-tabs span{height:100%;padding:13px 16px;width:123px;font-size:18px}
    .selected{border-bottom:4px solid #0f62fe;font-weight:600}
    .asset-list{background:#f4f4f4;font-size:16px}
    .asset-list .row{padding:0 20px;border-bottom:1px solid #d9d9d9;height:58px}
    .asset-list .row:first-child{background:#e0e0e0;font-weight:600;color:#161616;height:44px}
    .asset-list .row span{display:flex;align-items:center;gap:12px;color:#0043ce}
    .asset-list .row div{width:var(--type-width,45%)}
    .quick{font-size:17px;line-height:1.25;margin-top:19px;gap:15px}
    .quick i{width:31px;height:32px;background:url("projects/assist-me/demo/quick-start.webp")}
    .quick small{display:block;color:#b9b9be;margin-top:2px}
  </style>`;
  const bar = `<div class="ui-bar">${mark("menu", 20)}<span>IBM <b>Cloud Pak for Data</b></span>
    <div class="field">${mark("search", 18)}Search in your workspaces</div></div>`;
  const pane = (x, y, ry, rz, items) =>
    layer(
      x,
      y,
      442,
      764,
      ry,
      rz,
      `border-radius:17px;background:linear-gradient(140deg,#202126,#131315 85%);color:white;${float}`,
      box(
        26,
        27,
        390,
        118,
        "",
        `<div class="intro">
      <div class="row"><i>Find answers fast</i>${mark("close", 21)}</div>
      <p>View contextual resources or search for answers.</p></div>`,
      ) +
        items +
        box(
          26,
          681,
          390,
          73,
          "",
          `<div class="support">Additional support${mark("upRight", 21)}</div>`,
        ),
    );
  const search = box(
    26,
    152,
    390,
    57,
    "",
    `<div class="field">${mark("search")}Find information</div>`,
  );
  const section = (y, title) =>
    box(26, y, 390, 53, "", `<div class="section">${mark("down", 19, 2)}${title}</div>`);
  const card = (label, glyph = "doc", sub = "IBM Documentation") =>
    `<div class="help-card"><span class="round">${mark(glyph, 26)}</span><div>${label}<small>${sub}</small></div></div>`;
  const articles = (y, ...titles) =>
    section(y, `Recommended articles (${titles.length})`) +
    box(26, y + 59, 390, 108 * titles.length - 10, "", titles.map((title) => card(title)).join(""));

  // The homepage tour is the only tour suggested before a project is open.
  const quickStart = [
    ["Create data pipelines", "with DataStage"],
    ["Build customer profiles", "with IBM Match 360"],
    ["Catalog and govern data", "with Watson Knowledge Catalog"],
  ]
    .map(
      ([title, sub], index) =>
        `<div class="quick"><i style="background-position:0 -${index * 32}px"></i><span>${title}<small>${sub}</small></span></div>`,
    )
    .join("");
  const home =
    layer(
      87,
      157,
      880,
      558,
      15,
      -5,
      workspace + "color:white;background:#131313;",
      bar +
        box(
          153,
          49,
          659,
          236,
          "background:url('projects/assist-me/demo/workspace-hero.webp') center/cover;mask-image:linear-gradient(90deg,transparent,#000 13%);",
        ) +
        box(31, 97, 340, 95, "font-size:32px;", "Welcome, Kevin!") +
        box(
          33,
          192,
          202,
          71,
          "border-left:2px solid #78a9ff;padding-left:15px;font-size:19px;line-height:1.9;",
          `<b>Take a tutorial</b><br>${mark("arrow", 24)}`,
        ) +
        box(31, 308, 300, 250, "font-size:20px;", "<b>Quick start</b>" + quickStart) +
        box(
          341,
          325,
          319,
          118,
          "background:#222;padding:19px;font-size:18px;",
          `<div class="row"><b>Projects</b>${mark("plus")}</div><div style="margin-top:32px;font-size:16px;color:#ddd">Site search recommender</div>`,
        ) +
        box(
          341,
          457,
          319,
          144,
          "background:#222;padding:19px;font-size:18px;",
          `<div class="row"><b>Deployments</b>${mark("plus")}</div><div style="margin-top:14px;font-size:16px;color:#ddd">No deployment spaces</div>`,
        ),
    ) +
    pane(
      659,
      65,
      9,
      5,
      search +
        section(213, "Guided tours (1)") +
        articles(403, "Getting started", "Quick start tutorials"),
    ) +
    layer(
      515,
      331,
      565,
      127,
      12,
      4,
      purple,
      `<div class="focus"><span class="round">${mark("tour", 40)}</span>
        <div>Homepage tour<small>Guided tour · 2 steps</small></div>${mark("arrow", 38)}</div>`,
    );

  const tabs =
    '<div class="project-tabs"><span>Overview</span><span class="selected">Assets</span><span>Jobs</span><span>Manage</span></div>';
  const assets = `<div class="asset-list">
    <div class="row">Name<div>Type</div></div>
    <div class="row"><span>${mark("book", 18)}Site search recommender</span><div>Notebook</div></div>
    <div class="row"><span>${mark("file", 18)}terms-ht-small.csv</span><div>CSV</div></div>
    <div class="row"><span>${mark("file", 18)}urls-ht-small.csv</span><div>CSV</div></div>
  </div>`;

  // First step of the two-step Projects tour, attached to the active Assets tab.
  const tour =
    layer(
      90,
      117,
      905,
      616,
      13,
      -4.5,
      workspace,
      bar +
        box(
          32,
          75,
          517,
          77,
          "font-size:17px;color:#0f62fe;",
          'Projects &nbsp; /<div style="font-size:30px;color:#161616;margin-top:9px">Site search recommender</div>',
        ) +
        box(0, 165, 905, 54, "", tabs) +
        box(
          32,
          293,
          811,
          50,
          "",
          `<div class="field" style="background:#f4f4f4;color:#525252;font-size:17px;height:47px">${mark("search", 19)}Find assets</div>`,
        ) +
        box(32, 385, 811, 225, "", assets),
    ) +
    pane(
      673,
      62,
      5,
      6.5,
      search +
        section(225, "Guided tours (2)") +
        box(
          26,
          284,
          390,
          211,
          "",
          card("Welcome to Projects", "arrow", "Guided tour") +
            card("Take a tour of Projects", "tour", "Guided tour · 2 steps"),
        ) +
        section(509, "Recommended articles (1)") +
        box(26, 565, 390, 98, "", card("Managing assets in projects")),
    ) +
    layer(
      122,
      372,
      520,
      245,
      8,
      -5.5,
      purple + "padding:27px 33px;",
      box(155, -22, 52, 24, "background:#732fd5;clip-path:polygon(0 100%,50% 0,100% 100%);") +
        `<div class="row" style="font-size:32px">Explore project assets${mark("close", 21)}</div>
        <div style="font-size:23px;line-height:1.32;margin-top:14px;text-wrap:balance">The Assets page lists your data files, notebooks, and other resources.</div>
        <div class="row" style="font-size:21px;margin-top:24px">
          <span style="color:#f1e9ff">1 of 2</span>
          <span class="row" style="background:#fff;color:#491d8b;padding:12px 20px;gap:29px;font-weight:500">Next${mark("arrow")}</span>
        </div>`,
    );

  // The demo's “Add assets” query returns three articles.
  const resultTitles = [
    "Adding assets to a catalog",
    "Adding catalog assets to a project",
    "Adding data to a project",
  ];
  const query =
    layer(
      219,
      159,
      895,
      573,
      -16,
      4.5,
      workspace,
      box(
        0,
        0,
        895,
        48,
        "background:#161616;color:#fff;display:flex;align-items:center;justify-content:end;gap:23px;padding-right:21px;",
        `${mark("help", 21)}<span>Dallas</span>${mark("down", 16)}<span style="background:#eee;color:#393939;border-radius:50%;padding:8px;font-size:13px">KC</span>`,
      ) +
        box(0, 62, 895, 54, "", tabs) +
        box(
          0,
          115,
          566,
          458,
          "background:#f4f4f4;",
          box(
            0,
            72,
            566,
            60,
            "display:flex;align-items:center;justify-content:end;padding-right:21px;font-size:17px;",
            `<span class="row" style="gap:18px;background:#0f62fe;color:white;padding:12px 16px">New asset${mark("plus", 18)}</span>`,
          ) + box(0, 160, 545, 218, "--type-width:25%", assets),
        ) +
        box(
          566,
          115,
          329,
          460,
          "border-left:1px solid #ddd;background:#fafafa;padding:26px 24px;",
          `<div style="font-size:24px">Data in this project</div>
        <div style="margin-top:28px;border:1.5px dashed #8d8d8d;text-align:center;padding:39px 10px 43px;font-size:18px;line-height:1.38">
          <span style="color:#0f62fe">${mark("upload", 44, 1.4)}</span>
          <div style="margin-top:14px">Drop data files here or<br><span style="color:#0f62fe">browse for files</span></div>
        </div>`,
        ),
    ) +
    pane(103, 65, -8, -5, articles(290, ...resultTitles)) +
    layer(
      145,
      213,
      616,
      116,
      -10,
      -4,
      purple,
      `<div class="focus"><span class="round">${mark("search", 36)}</span>
        <span style="border-right:2px solid white;padding-right:4px">Add assets</span>${mark("close", 26)}</div>`,
    );

  return {
    "assist-me-home": base + home,
    "assist-me-tour": base + tour,
    "assist-me-search": base + query,
  };
};
