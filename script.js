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

// Inject a "See looks like this" Pinterest button into every outfit option.
// Query is built from the slot title (context, e.g. "Wedding · Garden Party Formal")
// plus the option title (e.g. "Floral Midi Dress + Block Heel"), which gives
// Pinterest enough to return real photos of completed outfits matching the brief.
function cleanText(t) {
  return t
    .replace(/\([^)]*\)/g, " ")           // drop "(Recommended)", "(her vibe)" etc.
    .replace(/[·•—–|]/g, " ")              // drop separators
    .replace(/\s+/g, " ")
    .trim();
}

document.querySelectorAll(".option").forEach((opt) => {
  const optionTitle = opt.querySelector("h4")?.textContent || "";
  const slot = opt.closest(".slot");
  const slotTitle = slot?.querySelector("h3")?.textContent || "";
  const query = cleanText(`${slotTitle} ${optionTitle} outfit women`);
  const url = `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(query)}`;

  const btn = document.createElement("a");
  btn.className = "pin-btn";
  btn.href = url;
  btn.target = "_blank";
  btn.rel = "noopener";
  btn.innerHTML = `<span class="pin-ico" aria-hidden="true">◎</span> See looks like this on Pinterest →`;
  btn.title = `Pinterest search: ${query}`;
  opt.appendChild(btn);
});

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
