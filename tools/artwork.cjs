// Optional renderer for the project illustrations and About badge.
// Use project slugs as arguments to update a single cover.
const { chromium } = require("playwright"),
  { execFileSync } = require("child_process"),
  fs = require("fs");
const { pathToFileURL } = require("node:url");
const filePath = require("node:path");
const dir = filePath.resolve(__dirname, "..");
const portfolio = require("../work.js");
const selected = new Set(process.argv.slice(2));
const img = (src, style = "") => '<img src="assets/' + src + '" style="' + style + '">';
const box = (x, y, w, h, css, inside = "") =>
  '<div style="position:absolute;left:' +
  x +
  "px;top:" +
  y +
  "px;width:" +
  w +
  "px;height:" +
  h +
  "px;" +
  css +
  '">' +
  inside +
  "</div>";
const svg = (w, h, s) =>
  '<svg width="' +
  w +
  '" height="' +
  h +
  '" viewBox="0 0 ' +
  w +
  " " +
  h +
  '" style="display:block">' +
  s +
  "</svg>";
const icon = (d, size = 25, color = "currentColor", fill = "none", stroke = 1.6) =>
  '<svg width="' +
  size +
  '" height="' +
  size +
  '" viewBox="0 0 24 24" fill="' +
  fill +
  '" stroke="' +
  color +
  '" stroke-linecap="round" stroke-linejoin="round" stroke-width="' +
  stroke +
  '"><path d="' +
  d +
  '"/></svg>';
const path = (d, color = "#353535", sw = 2, extra = "") =>
  '<path d="' + d + '" stroke="' + color + '" stroke-width="' + sw + '" fill="none" ' + extra + "/>";
const blue = "#0f62fe",
  violet = "#8a3ffc",
  black = "#161616";
const flex = "display:flex;align-items:center;",
  center = flex + "justify-content:center;",
  col = flex + "flex-direction:column;",
  row = flex + "justify-content:space-between;",
  space = "justify-content:space-between;";
const float = "box-shadow:0 25px 36px -8px #0b143840,0 5px 11px #0b14381a,0 1px 1px #131c3430;";
const paper = "background:#fff;border:1px solid #0001;border-radius:18px;" + float;
const chat = "M2 4h20v13H10l-5 4v-4H2z M7 9h10M7 13h6";
const bug =
  "M8 8h8a2 2 0 0 1 2 2v5a6 6 0 0 1-12 0v-5a2 2 0 0 1 2-2M9 8V6a3 3 0 0 1 6 0v2M3 6l3 4m15-4-3 4M3 13h3m12 0h3M3 20l4-3m14 3-4-3M12 12v9";
const arrow = "M3 12h18M14 5l7 7-7 7";
const check = "M4 12l5 5L20 6";
const sparkle = "M11 2Q11 12 2 12Q11 12 11 22Q11 12 20 12Q11 12 11 2M19 2v6M16 5h6";
const agent =
  "M5 6h14a2 2 0 0 1 2 2v11H3V8a2 2 0 0 1 2-2M12 2v4M8 11v2M16 11v2M1 12v3M23 12v3M8 19v2m8-2v2";
const shell = (title, right = "") =>
  '<div style="height:50px;' +
  row +
  'background:#161616;color:#fff;padding:0 22px; font-size:18px;"><span>IBM <b>' +
  title +
  '</b></span><span style="display:flex;align-items:center;gap:26px">' +
  right +
  icon("M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M9 9a3 3 0 1 1 4 3l-1 1v1m0 3h.1", 20) +
  icon("M3 6h18M3 12h18M3 18h18", 20) +
  "</span></div>";
const dots =
  "background-color:#f2f4f8;background-image:radial-gradient(#c1c7cd 1.2px,transparent 1.2px);background-size:17px 17px;";
const chip = (v, bg = "#e8daff", color = "#491d8b") =>
  '<span style="display:inline-block;padding:4px 12px 5px;border-radius:99px;background:' +
  bg +
  ";color:" +
  color +
  ';white-space:nowrap">' +
  v +
  "</span>";
function display(screen) {
  const finish =
    "border-radius:30px;background:linear-gradient(135deg,#e4e4e6,#727378 26%,#bbbcc2 41%,#fefefe 90%,#69696c);";
  const slab =
    box(
      -8,
      3,
      1042,
      628,
      "background:linear-gradient(180deg,#626469,#e6e6eb 3%,#a3a4aa 5%,#a0a1a6 92%,#fff 97%,#74767c 98%,#393940);border-radius:31px;box-shadow:-2px 2px 1px #3337,1px 12px 25px #19192b48,0 2px 9px #19192b22;",
    ) +
    box(
      -2,
      -2,
      1044,
      628,
      finish + "padding:3px;",
      box(
        2,
        2,
        1040,
        624,
        "border-radius:28px;background:#08090d;box-shadow:inset 0 0 2px 2px #35353a;overflow:hidden",
        box(21, 21, 998, 582, "overflow:hidden;background:white", screen) +
          box(
            0,
            0,
            1040,
            624,
            "background:linear-gradient(117deg,#ffffff24,#ffffff07 33%,#fff0 33.2%,transparent 66%,#e2f1ff11 80%,transparent)",
          ) +
          box(
            513,
            6,
            12,
            12,
            "background:radial-gradient(#323e70,#09091a 60%,#222 65%);border-radius:50%",
          ),
      ),
    );
  const foot =
    box(352, 734, 345, 28, "background:#100e272f;border-radius:50%;filter:blur(12px);") +
    box(
      351,
      586,
      339,
      175,
      "background:linear-gradient(90deg,#55565b,#a4a4aa 12%,#bfbfc4 70%,#9c9ca3 100%);clip-path:polygon(14% 0,84% 0,94% 85%,100% 91%,100% 97%,98% 100%,2% 100%,0 98%,0 94%,3% 90%);",
    ) +
    box(
      352,
      570,
      335,
      187,
      "clip-path:polygon(15% 0,85% 0,91% 70%,100% 96%,100% 100%,0 100%,9% 71%);border-radius:5px;background:linear-gradient(0deg,#e0e1e6 1%,#adadb0 6%,#b7b9c1 23%,#919299 31%,#46464a 51%,#343439 77%)",
    ) +
    box(
      350,
      748,
      340,
      12,
      "border-radius:80% 2% 9px 4px;background:linear-gradient(178deg,#babac1 18%,#e7e7e9 72%,#67676c 82%);",
    );
  return box(
    97,
    80,
    1040,
    760,
    "transform:perspective(2700px) rotateZ(-6deg) rotateY(19deg) rotateX(5deg);",
    foot + slab,
  );
}
const covers = {};
function flowUI() {
  const tasks = [
    "What’s your name?",
    "Which card interests you?",
    "Learn about our cards",
    "Confirm your selection",
    "Check eligibility",
  ];
  let list = box(
    0,
    96,
    238,
    500,
    "background:#e8e8e8;padding:19px 13px;",
    "<b>Conversation steps</b>" +
      tasks
        .map(
          (t, i) =>
            '<div style="background:white;border-radius:6px;margin-top:12px;padding:10px 12px;font-size:14px;line-height:1.31;' +
            (i === 1 ? "box-shadow:0 0 0 2px #0f62fe;" : "") +
            '"><b>Step ' +
            (i + 1) +
            "</b><br>" +
            t +
            '<br><small style="color:#6f6f6f">↓ &nbsp; Continue to next step</small></div>',
        )
        .join(""),
  );
  const step = (x, y, num, body, tags, w = 221) =>
    box(
      x,
      y,
      w,
      139,
      "background:white;border-radius:6px;border:1px solid #d5d7dc;font-size:15px;box-shadow:0 3px 8px #0001;",
      box(0, 0, w, 33, row + "background:#e0e0e0;padding:0 15px", "<b>Step " + num + "</b><b>···</b>") +
        box(14, 46, w - 25, 44, "", body) +
        box(14, 95, w - 28, 39, "font-size:13px", chip(tags)),
    );
  return (
    shell("watsonx Assistant") +
    box(
      0,
      50,
      998,
      46,
      row + "padding:0 18px;border-bottom:1px solid #c6c6c6;",
      "<b>Flow visualization</b><span>Read only</span><span>− &nbsp; 100% &nbsp; ＋</span>",
    ) +
    list +
    box(
      238,
      96,
      760,
      486,
      dots + "overflow:hidden;",
      svg(
        760,
        486,
        path(
          "M380 0V115M380 244V276Q380 302 350 302H208Q188 302 188 325V340M380 261V276Q380 302 406 302H545Q565 302 565 325V340",
          "#525252",
          2,
        ) + path("M182 331l6 7 6-7M559 331l6 7 6-7"),
      ) +
        step(75, 340, 3, "Learn about our cards.", "Ready") +
        step(454, 340, 4, "Confirm your selection.", "Yes, continue") +
        box(
          115,
          282,
          141,
          30,
          center + "color:white;background:#262626;border-radius:3px;font-size:14px;",
          "Not sure",
        ) +
        box(
          493,
          282,
          141,
          30,
          center + "color:white;background:#262626;border-radius:3px;font-size:14px;",
          "Card selected",
        ) +
        box(
          640,
          17,
          100,
          122,
          "background:white;border:1px solid #ddd;padding:8px;",
          svg(
            86,
            110,
            path("M44 0v37M44 45v15H22v24m22-24h22v24M22 90v20", "#a8a8a8") +
              '<rect x="3" y="23" width="79" height="42" fill="#d0e2ff" stroke="#0f62fe"/>' +
              [
                [35, 1],
                [35, 32],
                [12, 76],
                [55, 76],
                [12, 98],
              ]
                .map(
                  ([x, y], i) =>
                    '<rect x="' +
                    x +
                    '" y="' +
                    y +
                    '" width="19" height="10" fill="' +
                    (i === 1 ? blue : "#bbb") +
                    '"/>',
                )
                .join(""),
          ),
        ),
    )
  );
}
const focusNode = box(
  446,
  209,
  478,
  220,
  "background:white;border:3px solid #0f62fe;border-radius:13px;overflow:hidden;transform:perspective(2700px) rotateZ(-6deg) rotateY(19deg) rotateX(5deg);box-shadow:-5px 7px #0043ce,-11px 29px 30px -8px #04193957;",
  box(
    0,
    0,
    474,
    60,
    row + "padding:0 24px;background:#0f62fe;color:white;font-size:23px;",
    "<span>" + icon(chat, 22) + " &nbsp; Step 2</span> <span>•••</span>",
  ) +
    box(24, 74, 426, 64, "font-size:26px;font-weight:500;", "Which card are you interested in?") +
    box(
      24,
      119,
      426,
      84,
      "font-size:18px;line-height:2.05;",
      '<div style="color:#525252">Customer responds with</div><div style="display:flex;gap:10px;line-height:1.3">' +
        ["Travel", "Rewards", "Not sure"].map((t) => chip(t)).join("") +
        "</div>",
    ),
);

// conversation-builder
covers["conversation-builder"] = display(flowUI()) + focusNode;
const stamp = (text) =>
  '<div style="color:#6f6f6f;font-size:16px;font-weight:500;letter-spacing:2px;text-transform:uppercase">' +
  text +
  "</div>";
const tile = (x, y, w, h, style, text) => box(x, y, w, h, paper + style, text);
const circle = (color, d, size = 68) =>
  '<span style="display:inline-flex;align-items:center;justify-content:center;flex:none;background:' +
  color +
  ";border-radius:100%;width:" +
  size +
  "px;height:" +
  size +
  'px;color:white;">' +
  icon(d, size * 0.57) +
  "</span>";
const kafka = svg(
  87,
  87,
  [
    [30, 15],
    [30, 72],
    [65, 25],
    [65, 62],
  ]
    .map(
      ([x, y]) =>
        path("M30 44L" + x + " " + y, "white", 5) +
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="8" fill="#18181c" stroke="white" stroke-width="5"/>',
    )
    .join("") + '<circle cx="30" cy="44" r="12" fill="#18181c" stroke="white" stroke-width="5.5"/>',
);
const trap = "transform:perspective(1700px) rotateY(-18deg) rotateX(9deg) rotateZ(6deg);";
const switcher =
  '<span style="display:inline-block;background:#198038;width:70px;height:38px;border-radius:33px;padding:4px 5px 4px 35px"><span style="background:white;width:30px;height:30px;border-radius:50%;display:block;line-height:26px;text-align:center;color:black">' +
  icon(check, 20) +
  "</span></span>";
const trPanel = box(
  235,
  47,
  778,
  775,
  trap +
    paper +
    "border-radius:28px;overflow:hidden;background:#fff;box-shadow:9px 11px 1px #b7b9bd, 10px 24px 22px #31130c25;",
  box(
    0,
    0,
    778,
    110,
    row + "background:#19191d;color:white;font-size:32px;padding:0 29px",
    '<span style="' + flex + 'gap:18px;">' + kafka + "Kafka event</span>" + switcher,
  ) +
    box(
      36,
      145,
      705,
      294,
      "font:27px/1.65 Menlo;color:#393940;",
      '<div style="font:500 24px Plex;margin-bottom:20px;color:#525252;">Event payload</div>{<br>&nbsp; <span style="color:#6929c4">"order_id"</span> : "0186",<br>&nbsp; <span style="color:#6929c4">"status"</span> : <span style="color:#0e6027">"failed"</span>,<br>&nbsp; <span style="color:#6929c4">"currency"</span> : "USD"<br>}',
    ) +
    box(
      39,
      591,
      700,
      136,
      "background:#edf5ff;border-radius:18px;padding:26px;gap:20px;font-size:29px;" + flex,
      circle(blue, agent, 70) +
        '<span><b>Support agent</b><br><span style="font-size:23px">Start a run</span></span>' +
        box(620, 47, 40, 40, "", icon(arrow, 38, blue)),
    ),
);

// kafka-triggers
covers["kafka-triggers"] = box(
  0,
  0,
  1200,
  900,
  "transform:scale(.915);",
  trPanel +
    tile(
      105,
      450,
      824,
      150,
      trap +
        flex +
        "padding:0 36px;gap:22px;background:linear-gradient(117deg,#002d9c,#0f62fe 75%,#4589ff);color:white;font-size:28px;border-radius:17px;border:1px solid #ffffff88;box-shadow:6px 8px #002380,12px 27px 37px #00218655;",
      icon("M2 4h20l-8 10v5l-4 2v-7z", 43) +
        '<b>Filter</b> &nbsp; <span style="font-family:Menlo;font-size:28px;">status = “failed”</span>' +
        box(728, 48, 55, 55, "", circle("#24a148", check, 55)),
    ),
);
const flowNode = (x, y, label, c, d, dim = 1) =>
  box(
    x,
    y,
    260,
    83,
    flex +
      "font-size:23px;padding:0 17px;gap:15px;border:2px solid #c6c6c6;border-radius:13px;background:white;opacity:" +
      dim,
    circle(c, d, 44) + label,
  );
const flow = svg(
  1060,
  600,
  path(
    "M206 313H260Q310 313 310 258V108Q310 83 342 83H582M206 313H343 M206 313H260Q310 313 310 362V494Q310 526 342 526H550M594 313H990",
    "#78a9ff",
    4,
  ),
);
const timeline = ["User input", "Agent", "Tool call", "Answer"]
  .map((lab, i) =>
    box(
      29,
      120 + i * 105,
      487,
      92,
      row +
        "border:2px solid " +
        (i === 2 ? "#0f62fe" : "#e0e0e0") +
        ";border-radius:11px;background:" +
        (i === 2 ? "#edf5ff" : "white") +
        ";padding:16px;font-size:22px;",
      "<span>" +
        circle(["#24a148", "#0072c3", "#8a3ffc", "#24a148"][i], [chat, agent, bug, check][i], 41) +
        " &nbsp; " +
        lab +
        '</span><small style="color:#525252">' +
        [15, 431, 208, 104][i] +
        " ms</small>",
    ),
  )
  .join("");

// orchestrate-debugger
covers["orchestrate-debugger"] =
  tile(
    66,
    118,
    1005,
    625,
    "transform:perspective(1900px) rotateY(17deg) rotateZ(-4deg);overflow:hidden;",
    shell("watsonx Orchestrate") +
      box(
        0,
        50,
        1024,
        575,
        dots,
        flow +
          box(42, 32, 250, 42, "font-size:27px", "Agent flow") +
          box(
            48,
            274,
            165,
            79,
            center + "font-size:24px;border-radius:80px;background:#a7f0ba;color:#0e6027",
            "Start run",
          ) +
          flowNode(346, 41, "Search", blue, sparkle) +
          flowNode(346, 272, "Travel agent", "#0072c3", agent) +
          flowNode(346, 485, "Book hotel", violet, bug),
      ),
  ) +
  tile(
    605,
    211,
    545,
    573,
    "transform:perspective(2100px) rotateY(12deg) rotateZ(4deg);box-shadow:0 29px 40px #13244042,0 3px 2px #a8a8a8;overflow:hidden;",
    box(
      30,
      18,
      485,
      75,
      row + "font-size:29px;border-bottom:1px solid #c6c6c6;",
      "<b>Execution timeline</b>" + icon("M5 7h14M5 12h14M5 17h14"),
    ) + timeline,
  );
const helpTile = (y, title, sub, d = chat) =>
  box(
    24,
    y,
    369,
    99,
    flex + "gap:18px;padding:15px 20px;background:#393939;font-size:22px;",
    circle("#8a3ffc", d, 47) +
      "<span>" +
      title +
      '<br><small style="font-size:17px;color:#ddd">' +
      sub +
      "</small></span>",
  );

// assist-me
covers["assist-me"] =
  tile(
    82,
    154,
    892,
    561,
    "transform:perspective(1850px) rotateY(16deg) rotateZ(-4deg);overflow:hidden;",
    img("assist-me.webp", "width:100%;display:block;"),
  ) +
  box(
    667,
    50,
    420,
    778,
    "transform:perspective(1850px) rotateY(10deg) rotateZ(5deg);background:linear-gradient(142deg,#1d1e22,#121214);color:#fff;border-radius:16px;padding:29px 24px;font-size:22px;" +
      float,
    '<i style="font-size:30px">Find answers fast</i> &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; ×<p style="color:#c6c6c6;font-size:18px">View contextual resources and search for answers.</p>' +
      box(
        24,
        158,
        369,
        52,
        flex + "background:#353535;color:#bbb;padding-left:15px",
        icon("M16 16l6 6M10 2a8 8 0 1 1 0 16 8 8 0 1 1 0-16", 21) + " &nbsp; Find information",
      ) +
      box(24, 239, 350, 40, "", "⌄ &nbsp; Guided tours (1)") +
      helpTile(282, "Project overview", "Guided tour", arrow) +
      box(24, 412, 370, 40, "", "⌄ &nbsp; Recommended articles (2)") +
      helpTile(565, "Working with assets", "IBM Documentation") +
      box(24, 703, 370, 42, "color:#78a9ff", "Additional support &nbsp; ↗"),
  ) +
  tile(
    429,
    425,
    580,
    141,
    "transform:perspective(1800px) rotateY(12deg) rotateZ(4deg);background:linear-gradient(112deg,#6929c4,#8a3ffc);box-shadow:0 5px #491d8b,8px 25px 32px #13053658;color:white;padding:27px 34px;font-size:27px;gap:23px;" +
      flex,
    circle("#ffffff30", "M5 2h10l4 4v16H5zM14 2v6h5M9 12h6M9 16h6") +
      '<span>Adding assets to a project<br><small style="font-size:21px;color:#e8daff">IBM Documentation</small></span>',
  );
const bar = (y, x, w, c, label) =>
  box(
    0,
    y,
    628,
    93,
    "border-bottom:1px solid #e0e0e0;font-size:23px;padding:0 19px;",
    label + box(x, 49, w, 22, "background:" + c + ";border-radius:3px;"),
  );

// trace-navigation
covers["trace-navigation"] =
  tile(
    79,
    72,
    561,
    634,
    "transform:rotate(-8deg);background:#fff;padding:36px;overflow:hidden;font-size:26px;",
    '<b>Conversation</b><div style="font-size:20px;color:#6f6f6f;margin:12px 0">Order support &nbsp; · &nbsp; Today</div>' +
      box(
        123,
        151,
        411,
        88,
        center + "background:#d0e2ff;border-radius:25px 25px 3px 25px;",
        "Where’s my order?",
      ) +
      box(
        29,
        275,
        414,
        135,
        "background:#f4f4f4;border-radius:3px 25px 25px 25px;padding:24px;",
        "I’m having trouble finding the delivery date.",
      ) +
      box(
        30,
        496,
        350,
        68,
        center + "border-radius:10px;background:#0f62fe;color:white;gap:29px;",
        "View trace " + icon(arrow, 28),
      ),
  ) +
  tile(
    457,
    249,
    648,
    548,
    "transform:rotate(6deg);overflow:hidden;padding:28px;font-size:29px;",
    '<b>Trace</b> &nbsp; <span style="color:#6f6f6f;font-size:22px">1.2 s</span>' +
      box(
        16,
        91,
        622,
        420,
        "background:repeating-linear-gradient(90deg,transparent 0 88px,#eee 88px 89px);",
        bar(0, 20, 577, "#0043ce", "Support agent") +
          bar(106, 47, 181, "#009d9a", "Read order") +
          bar(212, 232, 224, "#da1e28", "Find delivery date") +
          bar(318, 471, 126, "#8a3ffc", "Reply"),
      ),
  ) +
  box(
    296,
    630,
    195,
    159,
    "transform:rotate(-12deg)",
    svg(
      194,
      159,
      path(
        "M4 11q79 137 173 58m-66-8 69 4-16 64",
        "#161616",
        10,
        'stroke-linejoin="round" stroke-linecap="round"',
      ),
    ),
  );
const phone = (x, y, rot, body) =>
  box(
    x,
    y,
    405,
    794,
    "transform:perspective(2400px) rotateY(-16deg) rotateZ(" +
      rot +
      "deg);border-radius:58px;background:linear-gradient(38deg,#151515,#bdbcc6 20%,#292832 42%,#d3d2de 76%,#222);box-shadow:7px 5px 1px #54545c,10px 23px 29px #1818274d;padding:5px;",
    box(
      3,
      3,
      399,
      788,
      "background:#0a0a0d;border-radius:55px;",
      box(
        12,
        12,
        375,
        764,
        "background:white;border-radius:43px;overflow:hidden;",
        box(
          0,
          0,
          375,
          49,
          row + "padding:0 29px;font-size:15px;font-weight:600",
          '9:41 <span style="width:111px;height:31px;border-radius:22px;background:black"></span> ▮▮▮ &nbsp; ▰',
        ) +
          body +
          box(115, 748, 145, 6, "background:#111;border-radius:5px;"),
      ),
    ),
  );
const msg = (y, a, t) =>
  box(
    a ? 94 : 20,
    y,
    a ? 257 : 304,
    80,
    "background:" +
      (a ? "#0043ce;color:white;" : "#f1f1f1;") +
      "padding:16px;border-radius:20px;font-size:19px;",
    t,
  );

// agent-debugger
covers["agent-debugger"] =
  tile(
    106,
    127,
    700,
    583,
    "transform:perspective(1800px) rotateY(17deg) rotateZ(-6deg);overflow:hidden;",
    shell("watsonx Assistant") +
      box(
        0,
        50,
        700,
        533,
        "background:#f4f4f4;padding:35px;font-size:26px;",
        "<b>Conversation steps</b>" +
          ["Confirm card details", "Replace card", "Send confirmation"]
            .map((s, i) =>
              box(
                39,
                110 + i * 132,
                590,
                111,
                "padding:20px 24px;background:white;border-left:8px solid " +
                  (i === 1 ? "#da1e28" : "#0f62fe") +
                  ";font-size:24px;",
                "<b>Step " +
                  (i + 4) +
                  "</b> &nbsp; " +
                  s +
                  '<br><span style="color:#525252;font-size:20px">' +
                  (i === 1 ? "Missing variable" : "Continue to next step") +
                  "</span>",
              ),
            )
            .join(""),
      ),
  ) +
  phone(
    651,
    51,
    7,
    box(
      0,
      48,
      375,
      66,
      flex + "padding:22px;font-size:24px;background:#161616;color:#fff",
      "Chat preview",
    ) +
      msg(148, true, "I need to replace my card.") +
      msg(252, false, "I’ll need to disable the card and send a new one.") +
      msg(360, true, "Yes, replace it please.") +
      box(
        18,
        662,
        340,
        59,
        row + "padding-left:15px;color:#6f6f6f;background:#f6f6f6;border-bottom:2px solid #0f62fe;",
        "Type something…" + circle(blue, arrow, 49),
      ),
  ) +
  tile(
    355,
    469,
    644,
    128,
    "transform:rotate(3deg);padding:15px 30px;background:#fff1f1;border:1px solid #da1e28;border-left:12px solid #da1e28;font-size:30px;border-radius:8px;" +
      row,
    circle("#da1e28", "M12 6v7M12 17v.1", 53) +
      '<b>Extension error</b><span style="color:#0f62fe">Inspect →</span>',
  );
const lineBox = (x, y, w, txt, c = "#fff") =>
  box(
    x,
    y,
    w,
    86,
    center +
      "font:29px/1.12 Bradley Hand,Plex;background:" +
      c +
      ";border:3px solid #222642;border-radius:8px;box-shadow:3px 4px #222642;",
    txt,
  );
const sheet =
  "background:#fffdf5;background-image:radial-gradient(#d3d5d5 1px,transparent 1.3px);background-size:20px 20px;box-shadow:0 1px 4px #32270026,0 6px 18px #32270017;";

// shared-authoring
covers["shared-authoring"] =
  box(99, 99, 997, 712, sheet + "transform:rotate(4deg)") +
  box(
    98,
    85,
    997,
    717,
    sheet + "transform:rotate(-5deg);border-radius:4px;",
    box(54, 44, 910, 50, "font:39px Bradley Hand,Plex;", "Watson Orchestrate") +
      box(651, 55, 278, 46, "font:18px Menlo;color:#566171;", "AUTHORING    /    2023") +
      svg(
        997,
        717,
        path(
          "M55 106L943 104M500 252V318M259 380V317H743V380M259 450V503H149V552M259 503H368V552M743 451V503H628V552M743 503H855V552",
          "#222642",
          3.5,
        ) + path("M241 356L259 377 276 359M726 359L743 377 762 357", "#222642", 4),
      ) +
      lineBox(336, 165, 328, "Authoring", "#d0e2ff") +
      lineBox(91, 380, 336, "Assistant", "#f6dda1") +
      lineBox(580, 380, 326, "Automation", "#c6edd8") +
      lineBox(54, 550, 184, "Actions") +
      lineBox(278, 550, 184, "Preview") +
      lineBox(539, 550, 184, "Skills") +
      lineBox(759, 550, 184, "Flows") +
      box(402, -19, 163, 65, "background:#e1d1ab99;transform:rotate(-2deg);"),
  );
const note = (x, y, w, h, r, c, head, txt) =>
  box(
    x,
    y,
    w,
    h,
    "transform:rotate(" +
      r +
      "deg);padding:43px 37px;color:#26212c;background:linear-gradient(127deg,#ffffff63,transparent 68%,#53300010)," +
      c +
      ";box-shadow:1px 3px 3px #18214414,6px 26px 35px -14px #2824525e;",
    stamp(head) + '<div style="margin-top:34px;font:40px/1.33 Bradley Hand,Plex;">' + txt + "</div>",
  );

// research-synthesis
covers["research-synthesis"] =
  note(96, 88, 436, 401, -12, "#ffe693", "Session 01", "Found the error in the timeline.") +
  note(658, 87, 426, 403, 9, "#c6e9ff", "Session 02", "Left the debugger to edit the tool.") +
  tile(
    239,
    368,
    730,
    440,
    "transform:rotate(-2deg);padding:38px 42px;font-size:32px;color:#181820;box-shadow:0 23px 43px #3e284241,1px 4px 2px #c5c4d1;",
    '<div style="' +
      flex +
      'font-weight:600;gap:17px;">' +
      circle(violet, sparkle, 59) +
      ' Research synthesis</div><div style="height:2px;background:#eee;margin:34px 0 26px"></div>' +
      stamp("Recurring theme") +
      '<div style="font-size:40px;line-height:1.2;letter-spacing:-1px;margin:15px 0 28px">Finding the failed step is only half the task.</div><div style="font-size:20px;">' +
      chip("Debugger") +
      " &nbsp; " +
      chip("Tool settings", "#d0e2ff", "#0043ce") +
      "</div>",
  );
const chart = svg(
  533,
  317,
  [20, 80, 140, 200, 260].map((y) => path("M0 " + y + "h527", "#ddd", 1.5)).join("") +
    [112, 145, 126, 170, 159, 203, 194, 237]
      .map(
        (a, i) =>
          '<rect x="' +
          (i * 65 + 15) +
          '" y="' +
          (264 - a) +
          '" width="34" height="' +
          a +
          '" fill="#0f62fe"/><rect x="' +
          (i * 65 + 15) +
          '" y="' +
          (264 - a) +
          '" width="34" height="' +
          a * 0.35 +
          '" fill="#33b1ff"/>',
      )
      .join("") +
    path("M31 204 L96 166 L161 188 L226 140 L291 149 L356 112 L421 117 L486 74", "#9f1853", 4) +
    ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"]
      .map(
        (l, i) =>
          '<text x="' + (15 + 65 * i) + '" y="294" fill="#525252" font-size="17">' + l + "</text>",
      )
      .join(""),
);
const dashboard =
  shell("Cognos Analytics") +
  box(
    0,
    50,
    979,
    520,
    "background:#f4f4f4;padding:26px 25px;font-size:27px;",
    "Sales overview" +
      box(
        23,
        84,
        569,
        413,
        "background:white;padding:21px;font-size:22px;",
        "Revenue by month<br><br>" + chart,
      ) +
      box(
        611,
        84,
        343,
        413,
        "background:white;padding:20px;font-size:22px;",
        "Sales by region" +
          box(
            42,
            98,
            260,
            260,
            "border-radius:50%;background:conic-gradient(#0f62fe 0 35%,#009d9a 35% 78%,#a56eff 78%);",
            box(
              49,
              49,
              162,
              162,
              center + "border-radius:50%;background:white;font-size:42px;",
              "$28k",
            ),
          ),
      ),
  );
const laptop = box(
  15,
  124,
  1170,
  719,
  "transform:perspective(2400px) rotateY(-15deg) rotateZ(4deg) rotateX(5deg);",
  box(
    72,
    0,
    1028,
    620,
    "background:linear-gradient(110deg,#404043,#aaa,#eee,#363639);border-radius:33px 33px 0 0;",
    box(
      4,
      4,
      1020,
      616,
      "background:#0a0a0d;border-radius:29px 29px 0 0;",
      box(21, 20, 978, 570, "overflow:hidden;", dashboard) +
        box(441, 13, 135, 24, "background:#0a0a0d;border-radius:7px;"),
    ),
  ) +
    box(
      0,
      614,
      1170,
      40,
      "background:linear-gradient(90deg,#999a9e,#e9e9e9 2%,#95969a 4%,#c6c7cd 9%,#ddddde 86%,#bdbdbf 94%,#898b91 97%,#e8e8ea 99%,#69696e);border-radius:3px 3px 48px 48px;box-shadow:inset 0 -11px 9px -6px #17171a9c;",
      box(
        472,
        0,
        234,
        15,
        "border-radius:0 0 17px 17px;background:linear-gradient(90deg,#888,#ddd 6%,#bdbdc1 94%,#777)",
      ),
    ),
);

// cognos-tour
covers["cognos-tour"] =
  laptop +
  tile(
    89,
    140,
    487,
    230,
    "background:#0f62fe;color:white;border:0;transform:rotate(-4deg);padding:26px 33px;",
    '<span style="font-size:20px">Product tour &nbsp; · &nbsp; 1 / 3</span><div style="font-size:29px;margin:18px 0">Select a bar to explore sales<br>for that month.</div><div style="text-align:right;font-size:24px;">Next &nbsp; →</div>' +
      box(300, 226, 48, 30, "background:#0f62fe;clip-path:polygon(0 0,100% 0,50% 100%);"),
  );

async function render() {
  const scratch = fs.mkdtempSync(filePath.join(require("node:os").tmpdir(), "portfolio-art-"));
  const browser = await chromium.launch({ channel: "chrome" }),
    page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1.6 });
  try {
    const base =
      '<html><head><meta charset="utf-8"><base href="' +
      pathToFileURL(dir + filePath.sep).href +
      '"><style>' +
      [400, 500, 600]
        .map(
          (w, i) =>
            '@font-face{font-family:Plex;src:url("projects/assist-me/demo/fonts/IBMPlexSans-' +
            ["Regular", "Medium", "SemiBold"][i] +
            '-Latin1.woff2");font-weight:' +
            w +
            "}",
        )
        .join("") +
      '@font-face{font-family:Veniat;src:url("assets/Veniat-Regular-ZUYZ7K3H.woff2")}@font-face{font-family:Veniat;font-weight:600;src:url("assets/Veniat-SemiBold-TJPQRO3J.woff2")}*{box-sizing:border-box}body{margin:0;overflow:hidden;font:16px Plex,sans-serif;color:#161616}b{font-weight:600}svg{vertical-align:middle}body>main{position:relative}</style></head>';
    async function draw(name, body, w, h, file, scale = 1.6) {
      file = filePath.join(dir, file);
      const f = scratch + "/" + name + ".html";
      fs.writeFileSync(f, base + "<body><main>" + body + "</main></body></html>");
      await page.setViewportSize({ width: w, height: h });
      await page.goto(pathToFileURL(f).href);
      await page.evaluate(async () => await document.fonts.ready);
      const out = scratch + "/" + name + ".png";
      await page.screenshot({ omitBackground: true, path: out, scale: scale === 1 ? "css" : "device" });
      if (file.endsWith("webp"))
        execFileSync("cwebp", [
          "-quiet",
          "-q",
          "94",
          "-m",
          "5",
          "-alpha_q",
          "99",
          "-sharp_yuv",
          out,
          "-o",
          file,
        ]);
      else fs.copyFileSync(out, file);
      console.log(name, fs.statSync(file).size);
    }

    for (const [slug, artwork] of Object.entries(covers)) {
      if (selected.size && !selected.has(slug)) continue;
      await draw(slug, artwork, 1200, 900, "assets/covers/" + slug + ".webp");
    }
    if (!selected.size || selected.has("badge")) {
      for (const copied of [false, true]) {
        const badge = box(
          0,
          0,
          640,
          900,
          "background:white;color:#16243a;font-family:Veniat;" +
            "padding:139px 58px 42px;font-size:28px;line-height:1.34;",
          '<div style="font-size:51px;letter-spacing:-1px;">Hi, I’m ' +
            portfolio.name.split(" ")[0] +
            '</div><div style="font-size:28px;color:#586881;margin:8px 0 36px">' +
            portfolio.title +
            " at IBM<br>" +
            portfolio.location +
            "</div>" +
            portfolio.bio.map((p) => "<p>" + p + "</p>").join("") +
            box(
              40,
              723,
              560,
              104,
              row +
                "padding:0 34px;border-radius:60px;font-size:27px;background:" +
                (copied ? "#ccf2e7" : "#edf2f7"),
              (copied ? "Email copied" : portfolio.email) +
                icon(copied ? check : "M8 8h12v13H8zM4 16V3h12v2", 27),
            ),
        );
        const key = copied ? "badge-copied" : "badge";
        await draw(key, badge, 640, 900, "assets/" + key + ".webp");
      }
      await draw(
        "strap",
        box(
          0,
          0,
          686,
          160,
          center + "background:#191a1e;color:#fff;font:600 43px Veniat;letter-spacing:4px;",
          portfolio.name.toUpperCase() + " &nbsp; •",
        ),
        686,
        160,
        "assets/strap.png",
        1,
      );
    }
  } finally {
    await browser.close();
    fs.rmSync(scratch, { recursive: true, force: true });
  }
}
render().catch((e) => {
  console.error(e);
  process.exit(1);
});
