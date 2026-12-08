// ===== EDIT YOUR DATA HERE =====
const techSkills = [
  ["Python","devicon-python-plain colored"], ["JavaScript","devicon-javascript-plain colored"],
  ["HTML5","devicon-html5-plain colored"], ["CSS3","devicon-css3-plain colored"]
];
const tools = [
  ["Git","devicon-git-plain colored"], ["GitHub","devicon-github-original"],
  ["VS Code","devicon-vscode-plain colored"]
];
// Paste your GitHub and live links between the quotes; buttons appear once filled
const projects = [
  { title:"SoulEsports", desc:"Gaming and esports website with player profiles, championship timeline, fan gallery and merchandise. Responsive dark theme.", stack:["HTML5","CSS3"], github:"", live:"", img:"https://placehold.co/600x340?text=SoulEsports" },
  { title:"Weather Prediction System", desc:"Collects environmental data with LoRa sensors, sends it over private 5G, and predicts weather using Linear Regression and LSTM.", stack:["Python","Pandas","Scikit-learn","IoT"], github:"", live:"", img:"https://placehold.co/600x340?text=Weather+Prediction" }
];
// ===== END OF DATA =====

const skillCard = ([name, icon]) => `<div class="card"><i class="${icon}"></i>${name}</div>`;
document.getElementById("techSkills").innerHTML = techSkills.map(skillCard).join("");
document.getElementById("tools").innerHTML = tools.map(skillCard).join("");

document.getElementById("projectGrid").innerHTML = projects.map((p, i) => `
  <div class="card project ${i > 2 ? "hidden" : ""}">
    <img src="${p.img}" alt="${p.title} cover">
    <div class="project-body">
      <h4>${p.title}</h4><p>${p.desc}</p>
      <div class="tags">${p.stack.map(s => `<span>${s}</span>`).join("")}</div>
      ${p.github ? `<a href="${p.github}" target="_blank" class="btn btn-outline">GitHub</a>` : ""}
      ${p.live ? `<a href="${p.live}" target="_blank" class="btn btn-primary">Live Demo</a>` : ""}
    </div>
  </div>`).join("");

const moreBtn = document.getElementById("moreBtn");
if (projects.length <= 3) moreBtn.style.display = "none";
moreBtn.onclick = () => {
  const hidden = document.querySelectorAll(".project.hidden");
  const showing = hidden.length === 0;
  document.querySelectorAll(".project").forEach((el, i) => { if (i > 2) el.classList.toggle("hidden", showing); });
  moreBtn.textContent = showing ? "View more projects" : "Show fewer projects";
};

// Mobile menu
const navLinks = document.getElementById("navLinks");
document.getElementById("menuBtn").onclick = () => navLinks.classList.toggle("open");
navLinks.querySelectorAll("a").forEach(a => a.onclick = () => navLinks.classList.remove("open"));

// Contact form opens the visitor's email app with the message filled in
document.getElementById("contactForm").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`;
  location.href = `mailto:vivekchary2302@gmail.com?subject=Portfolio message&body=${encodeURIComponent(body)}`;
};
