// Typing effect
const roles = [
  "Full Stack Developer",
  "React & Next.js",
  "Node.js & Python",
  "APIs & Databases",
  "Open to Lead Roles"
];
const typedEl = document.getElementById("typed");
let roleIdx = 0, charIdx = 0, deleting = false;

function tick() {
  const current = roles[roleIdx];
  typedEl.textContent = current.slice(0, charIdx);
  let delay = deleting ? 45 : 90;
  if (!deleting && charIdx === current.length) {
    delay = 1600;
    deleting = true;
  } else if (deleting && charIdx === 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    delay = 400;
  } else {
    charIdx += deleting ? -1 : 1;
  }
  setTimeout(tick, delay);
}
tick();

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
