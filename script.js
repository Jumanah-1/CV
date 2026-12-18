const $ = (s) => document.querySelector(s);
const letters = {
  J: [31, 2, 2, 2, 18, 18, 12],
  U: [17, 17, 17, 17, 17, 17, 14],
  M: [17, 27, 31, 21, 17, 17, 17],
  A: [14, 17, 17, 31, 17, 17, 17],
  N: [17, 25, 25, 21, 19, 19, 17],
  H: [17, 17, 17, 31, 17, 17, 17],
  L: [16, 16, 16, 16, 16, 16, 31],
  O: [14, 17, 17, 17, 17, 17, 14],
  T: [31, 4, 4, 4, 4, 4, 4],
  I: [31, 4, 4, 4, 4, 4, 31],
  B: [30, 17, 17, 30, 17, 17, 30],
};
let paths = "";
["JUMANAH", "ALOTAIBI"].forEach((word, line) => {
  let d = "";
  [...word].forEach((ch, x) =>
    letters[ch].forEach((row, y) => {
      for (let j = 0; j < 5; j++)
        if (row & (16 >> j))
          d +=
            "M" +
            (x * 6 + j + (line ? 0 : 3)) +
            " " +
            (line * 9 + y) +
            "h1v1h-1Z";
    }),
  );
  paths +=
    '<path d="' +
    d +
    '" fill="url(#gold)" stroke="url(#gold)" stroke-width=".36"/>';
});
$("h1").innerHTML =
  '<svg viewBox="-1 -1 49 18"><defs><linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fffad1"/><stop offset=".5" stop-color="#ffdf73"/><stop offset="1" stop-color="#ff9a44"/></linearGradient></defs>' +
  paths +
  "</svg>";
for (const [x, y] of [
  [13, 7],
  [78, 3],
  [7, 38],
  [91, 35],
  [30, 48],
  [75, 51],
  [58, 6],
]) {
  const star = document.createElement("i");
  star.style.cssText =
    "left:" + x + "%;top:" + y + "%;animation-delay:-" + x / 10 + "s";
  star.textContent = "✦";
  $("#home").append(star);
}
let timer, pet;
$("#cat").onclick = () => {
  clearTimeout(pet);
  $("#cat").className = "pet";
  pet = setTimeout(() => ($("#cat").className = ""), 1000);
};
const story =
  "Hi! I’m Jumanah, a Computer Science student at Shaqra University. Welcome to my little pixel world! Each island holds a project, a challenge, and a part of my journey. Ready to explore?";
function complete() {
  clearInterval(timer);
  $("#story").textContent = story;
  $("#skip").hidden = true;
}
$("#start").onclick = () => {
  $("#menu").hidden = true;
  $("#home").className = "talk";
  $("#intro").hidden = false;
  $("#skip").hidden = false;
  $("#story").textContent = "";
  let n = 0;
  timer = setInterval(() => {
    $("#story").textContent = story.slice(0, ++n);
    if (n >= story.length) complete();
  }, 24);
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) complete();
  $("#go").focus({ preventScroll: true });
};
$("#skip").onclick = complete;
$("#quick").onclick = $("#go").onclick = () => {
  complete();
  $("#home").hidden = true;
  $("#world").hidden = false;
  $("#back").focus();
};
$("#back").onclick = () => {
  $("#world").hidden = true;
  $("#home").hidden = false;
  $("#menu").hidden = false;
  $("#intro").hidden = true;
  $("#home").className = "";
  $("#start").focus();
};
const projects = [
  [
    "Basir",
    "Our team built a visual question answering system for people with visual impairments. Users can ask questions about an image in Arabic or English.",
    "I worked on the Qwen visual question answering model, API integration and evaluation.",
    "ywnu/Visual-Question-Answering",
    27,
    15,
  ],
  [
    "Tabayyan",
    "An Arabic voice and text assistant for women’s questions about Islamic rulings. It retrieves relevant sources and cites them in its answers.",
    "I worked on retrieval-augmented generation and the logic for declining or referring questions when evidence was insufficient.",
    "Jumanah-1/tabayyann",
    73,
    26,
  ],
  [
    "SafeHeal Cloud",
    "Our team built an AI agent that reviews Dockerfiles and incident logs, connects risks to evidence and suggests safer configurations.",
    "I designed prompts and the reasoning process for the agent.",
    "Jumanah-1/SafeHeal-Cloud",
    28,
    38,
  ],
  [
    "Maze Solver",
    "A visual comparison of BFS, DFS, A* and Greedy Best-First Search. Watch each algorithm explore cells and compare the paths it finds.",
    "I helped build the visualization in Python with Pygame.",
    "Jumanah-1/AI-Maze-Solver-Visualizer",
    71,
    48,
  ],
  [
    "BASMAH",
    "A team database project that connects records with their supporting evidence and sources.",
    "I worked on schema integration and researched evidence sources.",
    "ywnu/BASMAH",
    29,
    67,
  ],
  [
    "Shortest Path",
    "A Java implementation of Dijkstra’s algorithm for finding the shortest route through a weighted graph.",
    "I worked on graph validation and testing across 17 test cases.",
    "Jumanah-1/Shortest-Path-Analysis",
    64,
    85,
  ],
];
const collections = {
  Certificates: [
    "HTML Essentials · Cisco",
    "Machine Learning (ML-101) · Tuwaiq Academy",
    "Python 101 · Tuwaiq Academy",
    "Deep Learning Using PyTorch · Tuwaiq Academy",
    "Cybersecurity · IBM SkillsBuild",
  ],
  Attendance: [
    "Prompt Engineering Essentials · ZAKA & DAIH · 30 Nov 2026",
    "Choosing Your Career Path in Computing · DAIH · 28 Oct 2026",
    "LLMs and Retrieval-Augmented Generation (RAG) · IslamicAIch · 2 Oct 2026",
    "Business Model Innovation: From Idea to Opportunity · IslamicAIch · 2 Oct 2026",
    "Smart Automation in Tasks and Business · Thakaa AI Center · Feb 2026",
  ],
  Activities: [
    "IslamicAIch · Shortlisted with Tabayyan",
    "Nebius × NVIDIA and CyberNext · SafeHeal Cloud",
    "AWS at LEAP · Helped plan Wasal during a one-day hackathon",
    "DAIH · Event organization, media and documentation",
    "Middle school outreach · Co-presented a session on data protection and preparing for university admissions.",
    "LEAP 2026 · Attendee",
    "ICAN · Attendee",
  ],
};
const visited = new Set(),
  dialog = $("dialog");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let current = -1,
  position = 0,
  pending;
let origin;
function page(title, html, kind = "") {
  origin = null;
  clearTimeout(pending);
  current = -1;
  dialog.className = kind;
  $("#close").classList.remove("pinned");
  $("#info").innerHTML = '<h2 id="heading">' + title + "</h2>" + html;
  $("footer").replaceChildren();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $("#close").focus({ preventScroll: true });
}
function button(parent, label, fn) {
  const b = document.createElement("button");
  b.textContent = label;
  b.onclick = fn;
  $(parent).append(b);
  return b;
}
function progress() {
  $("#level").textContent = "LEVEL " + visited.size + "/" + projects.length;
  projects.forEach(([name], i) => {
    const b = $("#p" + i);
    b.classList.toggle("seen", visited.has(i));
    b.setAttribute("aria-label", name + (visited.has(i) ? ", visited" : ""));
  });
}
const stops = [
  [26, 15],
  [73, 25],
  [29, 38],
  [71, 48],
  [29, 67],
  [64, 85],
];
function move(i, animate = true) {
  const party = $("#party");
  const [x, y] = stops[i];
  const [a, b] = stops[position];
  party.getAnimations().forEach((anim) => anim.cancel());
  party.style.left = x + "%";
  party.style.top = y + "%";
  $("#base").hidden = i === 0;
  if (animate && !reduced.matches) {
    party
      .querySelectorAll("img")
      .forEach((child, n) =>
        child.animate(
          [
            { transform: "translateY(0)" },
            {
              transform: "translateY(-14%) rotate(" + (x < a ? -6 : 6) + "deg)",
            },
            { transform: "translateY(0)" },
          ],
          { duration: 470, delay: n * 60, easing: "ease-out" },
        ),
      );
    party.animate(
      [
        { left: a + "%", top: b + "%" },
        { left: (a + x) / 2 + "%", top: (b + y) / 2 - 9 + "%" },
        { left: x + "%", top: y + "%" },
      ],
      { duration: 480, easing: "ease-in-out" },
    );
  }
  party.classList.toggle("homebase", i === 0 && !animate);
  if (i === 0 && animate)
    Promise.allSettled(party.getAnimations().map((a) => a.finished)).then(
      () => {
        if (position === 0) party.classList.add("homebase");
      },
    );
  position = i;
}
function travel(i) {
  clearTimeout(pending);
  $("#p" + i).scrollIntoView({
    block: "center",
    behavior: reduced.matches ? "instant" : "smooth",
  });
  move(i);
  pending = setTimeout(() => mission(i), reduced.matches ? 0 : 580);
}
const scenes = [
  [0, 70, 198, 132],
  [149, 156, 211, 132],
  [0, 297, 201, 116],
  [147, 385, 213, 119],
  [0, 530, 210, 155],
  [108, 699, 252, 143],
];
const topics = [
  "Visual Question Answering",
  "Islamic Q&A for Women",
  "AI for Cyber Defense",
  "Pathfinding Algorithms",
  "Database Design",
  "Graph Algorithms",
];
function island(i) {
  const [x, y, w, h] = scenes[i];
  return (
    '<span class="islet islet' +
    i +
    '" aria-hidden="true" style="aspect-ratio:' +
    w +
    "/" +
    h +
    ";background-size:" +
    36000 / w +
    "% auto;background-position:" +
    (100 * x) / (360 - w) +
    "% " +
    (100 * y) / (1008 - h) +
    '%"></span>'
  );
}
function mission(i, returnTo) {
  i = (i + projects.length) % projects.length;
  const [title, desc, role, repo] = projects[i];
  if (position !== i) move(i, false);
  visited.add(i);
  progress();
  page(
    title,
    `<div class="questArt q${i}">${i ? island(i) : ""}</div>
    <article class="inset"><div class="kicker">MISSION ${i + 1} / ${projects.length}</div>
    <h3>${title}</h3><b>${topics[i]}</b><p>${desc}</p>
    <div class="divide">✦</div><strong>MY ROLE</strong><p>${role}</p>
    <div class="steps"><a class="pink" href="https://github.com/${repo}" rel="noopener" target="_blank">View on GitHub</a></div></article>`,
    "illustrated quest",
  );
  current = i;
  origin = returnTo;
  button(".steps", "‹", () => mission(i - 1, returnTo)).setAttribute(
    "aria-label",
    "Previous project",
  );
  button(".steps", "›", () => mission(i + 1, returnTo)).setAttribute(
    "aria-label",
    "Next project",
  );
  if (visited.size === projects.length)
    button("footer", "Finish Journey", finish).className = "pink";
}
function finish() {
  page(
    "Journey Complete",
    `<div class="partyScene"><div class="fire f1"></div><div class="fire f2"></div><div class="fire f3"></div>
    <div class="award"><div aria-hidden="true">${"★".repeat(projects.length)}</div>${visited.size}/${projects.length} islands visited</div></div>
    <p>Thanks for exploring my world!</p>`,
    "illustrated finale",
  );
  button("footer", "Play Again", () => {
    visited.clear();
    move(0, false);
    progress();
    dialog.close();
    $("#world").scrollTop = 0;
    $("#back").click();
  }).className = "pink";
  button("footer", "Contact", () => contact(finish));
}

function sprite(sheet, x, y, w, h) {
  return (
    '<span aria-hidden="true" class="cut" style="aspect-ratio:' +
    w +
    "/" +
    h +
    ";background-image:url(assets/" +
    sheet +
    ".webp);background-size:" +
    36000 / w +
    "% auto;background-position:" +
    (100 * x) / (360 - w) +
    "% " +
    (100 * y) / (640 - h) +
    '%"></span>'
  );
}
function trophies(tab = "Certificates") {
  const badges = [
    [56, 256],
    [205, 256],
    [56, 376],
    [205, 489],
    [56, 489],
  ];
  const tickets = [244, 316, 390, 464, 538];
  const icons = [
    ["events", 40, 270, 84, 86],
    ["events", 40, 386, 84, 86],
    ["tickets", 48, 470, 58, 56],
    ["events", 40, 501, 84, 86],
    ["profile", 56, 319, 56, 43],
    ["tickets", 48, 322, 59, 56],
    ["cabinet", 205, 256, 101, 69],
  ];
  const html = collections[tab]
    .map((item, i) => {
      const [name, source] = [
        item.split(" · ")[0],
        item.split(" · ").slice(1).join(" · "),
      ];
      if (tab === "Certificates") {
        return (
          "<li>" +
          sprite("cabinet", ...badges[i], 101, i === 3 ? 61 : 70) +
          "<b>" +
          name +
          "</b><small>" +
          source +
          "</small></li>"
        );
      }
      if (tab === "Attendance") {
        return (
          "<li>" +
          sprite("tickets", 30, tickets[i] + 3, 78, 60) +
          '<div><b dir="auto">' +
          name +
          "</b><small>" +
          source +
          "</small></div></li>"
        );
      }
      return (
        "<li>" +
        sprite(...icons[i]) +
        "<div><small>" +
        [
          "Hackathon",
          "Hackathon",
          "Hackathon",
          "Community",
          "Outreach",
          "Conference",
          "Conference",
        ][i] +
        "</small><b>" +
        name +
        "</b>" +
        source +
        "</div></li>"
      );
    })
    .join("");
  page(
    "Trophy Room",
    '<div id="tabs"></div><div class="case"><ul>' + html + "</ul></div>",
    "illustrated " + tab,
  );
  if (!$("#home").hidden) origin = quickCV;
  Object.keys(collections).forEach((t) => {
    const b = button("#tabs", t, () => {
      trophies(t);
      $("#tabs [aria-pressed=true]").focus({ preventScroll: true });
    });
    b.setAttribute("aria-pressed", t === tab);
  });
}
const links =
  '<div class="links"><a href="mailto:jumanah.m.alotaibi@gmail.com">jumanah.m.alotaibi@gmail.com</a><a href="https://github.com/Jumanah-1" target="_blank" rel="noopener">GitHub</a><a href="https://www.linkedin.com/in/jumanah-alotaibi-81113a333/" target="_blank" rel="noopener">LinkedIn</a></div>';
const bio =
  '<div class="portrait"><img src="assets/player.webp" alt=""><div><strong>Jumanah Alotaibi</strong><br>Computer Science Student</div></div><h3>About me</h3><p>I like breaking complex problems into smaller steps and automating repetitive work. My goal is to become an AI engineer and build tools that make everyday tasks easier.</p><h3>Education</h3><p>Bachelor’s in Computer Science<br>Shaqra University · 2024 – 2028 (expected)</p>';
const skills = {
  "Programming & Web": ["Python", "Java", "SQL", "HTML", "CSS", "JavaScript"],
  "AI & Automation": [
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "PyTorch",
    "RAG",
    "Prompt Engineering",
    "Automation",
  ],
  "Tools & Methods": ["Git", "GitHub", "Problem Solving"],
};
const items = [
  [
    "Python",
    "I used Python and Pygame to show how search algorithms move through a maze.",
    3,
  ],
  [
    "Java",
    "I used Java to implement and test shortest paths in weighted graphs.",
    5,
  ],
  [
    "SQL",
    "I worked with relational tables and the connections between records and evidence.",
    4,
  ],
  [
    "HTML",
    "I used semantic HTML to structure this portfolio and its interactive screens.",
  ],
  [
    "CSS",
    "I used CSS to build the pixel frames, responsive layout and character animations.",
  ],
  [
    "JavaScript",
    "I used JavaScript to track island visits and connect the map, diary and project cards.",
  ],
  [
    "PyTorch",
    "I trained a model to classify clothing images and reviewed which categories it confused.",
  ],
  [
    "RAG",
    "I used retrieval to find sources for answers about women’s Islamic rulings.",
    1,
  ],
  [
    "Computer Vision",
    "I worked on a model that answers questions about photos in Arabic and English.",
    0,
  ],
  [
    "Machine Learning",
    "I compared model predictions with test labels using precision, recall and F1 scores.",
  ],
  [
    "Deep Learning",
    "I explored how a vision-language model connects visual features to questions.",
    0,
  ],
  [
    "Prompt Engineering",
    "I wrote prompts to help an AI agent explain its reasoning using evidence.",
    2,
  ],
  [
    "Automation",
    "I enjoy turning repetitive checks into steps an agent can perform.",
    2,
  ],
  ["Git", "I use Git to track changes and work on shared code."],
  [
    "GitHub",
    "I use GitHub to collaborate with teammates and share project code.",
  ],
  [
    "Problem Solving",
    "I compared search strategies by looking at path length and explored cells.",
    3,
  ],
];
const extras = [
  ["cabinet", 205, 256, 101, 70],
  ["events", 43, 504, 77, 76],
  ["tickets", 47, 251, 58, 50],
  ["tickets", 48, 544, 60, 56],
  ["tickets", 48, 324, 60, 56],
  ["post", 51, 550, 50, 46],
  ["tickets", 48, 472, 60, 54],
];
function inventory(selected = 7) {
  page(
    "Skills Inventory",
    '<div class="pack"></div><div class="skillPages"></div><div class="inset" id="detail" aria-live="polite"></div>',
    "illustrated gear",
  );
  const start = selected < 9 ? 0 : 9;
  $(".pack").classList.toggle("more", start === 9);
  items.slice(start, start + 9).forEach(([name], j) => {
    const k = start + j;
    const icon =
      k < 9
        ? sprite(
            "bag",
            44 + (j % 3) * 103,
            [225, 311, 395][Math.floor(j / 3)],
            69,
            51,
          )
        : sprite(...extras[k - 9]);
    const key = button(".pack", "", () => selectSkill(k));
    key.innerHTML = icon + "<span>" + name + "</span>";
    key.dataset.skill = k;
  });
  ["1 · Core", "2 · More"].forEach((label, n) => {
    const b = button(".skillPages", label, () => inventory(n ? 9 : 7));
    b.setAttribute("aria-pressed", n === start / 9);
  });
  selectSkill(selected);
}
function selectSkill(k) {
  document
    .querySelectorAll(".pack button")
    .forEach((el) =>
      el.setAttribute("aria-pressed", Number(el.dataset.skill) === k),
    );
  const [name, example, index] = items[k];
  $("#detail").innerHTML =
    "<strong>✦ " + name + " ✦</strong><p>" + example + "</p>";
  if (index !== undefined)
    button("#detail", "View " + projects[index][0] + " →", () =>
      mission(index, () => inventory(k)),
    ).className = "pink";
  if (k === 14)
    $("#detail").innerHTML +=
      '<a class="pink" href="https://github.com/Jumanah-1" target="_blank" rel="noopener">My GitHub</a>';
}
function profile() {
  page(
    "Player Profile",
    `<article class="inset"><h3>Jumanah Alotaibi</h3>
    <div class="major">Computer Science Student</div>
    <div class="school">${sprite("profile", 56, 319, 56, 43)}<div><strong>EDUCATION</strong><br>Shaqra University<br>BSc in Computer Science<br>2024 – 2028 (expected)</div></div>
    <div class="divide">✦</div><strong>ABOUT ME</strong>
    <p>I like breaking down complex problems and finding simpler ways to get things done. I want to become an AI engineer and automate the tasks people repeat every day.</p>
    <p>With my teams, I’ve helped people ask questions about photos in Basir and find sources for answers in Tabayyan.</p></article>`,
    "illustrated profile",
  );
  button("footer", "Explore Projects →", log).className = "pink";
}
function contact(back) {
  const cards = [
    ["Email", "jumanah.m.alotaibi@gmail.com", "mailto:jumanah.m.alotaibi@gmail.com"],
    [
      "LinkedIn",
      "Jumanah Alotaibi",
      "https://www.linkedin.com/in/jumanah-alotaibi-81113a333/",
    ],
    ["GitHub", "@Jumanah-1", "https://github.com/Jumanah-1"],
  ];
  page(
    "Contact",
    `<article class="inset"><h3>✦ Let’s Connect ✦</h3><p>Have a project in mind or just want to say hi?</p><div class="divide">✦</div>
    ${cards.map(([name, label, href], i) => `<a class="postLink" href="${href}" ${i ? 'target="_blank" rel="noopener"' : ""}>${sprite("post", 47, [403, 476, 548][i], 55, 50)}<div><b>${name}</b><small>${label}</small></div><span aria-hidden="true">→</span></a>`).join("")}</article>`,
    "illustrated post",
  );
  if (typeof back === "function") origin = back;
}

function log() {
  const details = topics;
  const total = projects.length;
  const stars = Array.from({ length: total }, (_, i) =>
    i < visited.size ? "★" : "☆",
  ).join("");
  page(
    "Mission Log",
    '<div class="paper"><h3>Islands visited</h3><div class="score">' +
      visited.size +
      " / " +
      total +
      ' <span aria-hidden="true">' +
      stars +
      '</span></div><div id="missions"></div></div>',
    "illustrated journal",
  );
  projects.forEach(([title], i) => {
    const b = button("#missions", "", () => mission(i, log));
    const image = island(i);
    b.innerHTML =
      image +
      "<div><b>" +
      title +
      "</b><small>" +
      details[i] +
      "</small></div><em>›</em>";
    if (visited.has(i)) b.classList.add("done");
    b.setAttribute("aria-label", title + (visited.has(i) ? ", visited" : ""));
  });
  button("footer", "Back to Map", () => dialog.close());
  if (visited.size === total) button("footer", "Finish", finish);
}
function quickCV() {
  page(
    "Quick CV",
    bio +
      "<h3>Skills</h3><p>" +
      Object.values(skills).flat().join(" · ") +
      '</p><h3>Projects</h3><div id="list"></div><h3>Contact</h3>' +
      links,
  );
  projects.forEach(([name], i) =>
    button("#list", name, () => {
      mission(i, quickCV);
    }),
  );
  button("footer", "Trophy Room", () => trophies());
}
$("#cv").onclick = quickCV;
const actions = {
  About: profile,
  Trophies: () => trophies(),
  Skills: () => inventory(),
  Log: log,
  Contact: contact,
};
projects.forEach(([title, , , , x, y], i) => {
  const b = button("#chart", "", () => travel(i));
  b.id = "p" + i;
  b.style.left = x + "%";
  b.style.top = y + "%";
});
Object.entries(actions).forEach(([name, fn], i) => {
  const b = button("nav", "", fn);
  b.setAttribute("aria-label", name);
  b.style.left = 10 + i * 20 + "%";
});
$("#back").addEventListener("click", () => clearTimeout(pending));
function dismiss() {
  if (origin) origin();
  else dialog.close();
}
$("#close").onclick = dismiss;
dialog.oncancel = (e) => {
  if (origin) {
    e.preventDefault();
    dismiss();
  }
};
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dismiss();
  }
};
dialog.onkeydown = (e) => {
  if (current >= 0 && ["ArrowRight", "ArrowLeft"].includes(e.key))
    mission(current + (e.key === "ArrowRight" ? 1 : -1), origin);
};
dialog.onclose = () => {
  if (current >= 0 && !$("#world").hidden) {
    const target = $("#p" + current);
    target.focus({ preventScroll: true });
    target.scrollIntoView({
      block: "center",
      behavior: reduced.matches ? "instant" : "smooth",
    });
  }
};
move(0, false);
progress();
dialog.addEventListener("scroll", () => {
  $("#close").classList.toggle("pinned", dialog.scrollTop > 24);
});
