// Highlight the current day section in the nav as the user scrolls.
const sections = Array.from(document.querySelectorAll("section[id]"));
const navLinks = Array.from(document.querySelectorAll(".daynav a"));

function linkFor(id) {
  return navLinks.find((a) => a.getAttribute("href") === "#" + id);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = linkFor(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.remove("active"));
        link.classList.add("active");
      }
    });
  },
  { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
);
sections.forEach((s) => observer.observe(s));

// Active-state style injected so we don't have to round-trip the CSS file.
const style = document.createElement("style");
style.textContent = `.daynav a.active { background: var(--ink); color: var(--bg); }`;
document.head.appendChild(style);

// Smooth-scroll day nav offsets the sticky bar.
navLinks.forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href").slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: y, behavior: "smooth" });
    history.replaceState(null, "", "#" + id);
  });
});
