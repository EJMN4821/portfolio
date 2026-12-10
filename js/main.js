/* =========================================================
   Portfolio interactions
   - Mobile menu toggle
   - Light/dark theme (remembers choice)
   - Highlights the nav link for the section on screen
   - Scroll reveal animation
   - Contact form: sends via Formspree, falls back to email app
   ========================================================= */

// ---------- Mobile menu ----------
const toggle = document.querySelector(".nav__toggle");
const menu = document.querySelector(".nav__menu");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => setMenu(false))
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// ---------- Theme ----------
const root = document.documentElement;
const themeBtn = document.querySelector(".theme-toggle");

function getSavedTheme() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
  );
}

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(getSavedTheme() || (prefersDark ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch { /* storage blocked */ }
});

// ---------- Active nav link while scrolling ----------
const navLinks = document.querySelectorAll('.nav__menu a[href^="#"]');
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) =>
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((section) => navObserver.observe(section));

// ---------- Scroll reveal animation ----------
// Elements fade in and slide up when they scroll into view.
// Items in the same group (like project cards) appear one after another.
const revealGroups = [
  ".hero > *",
  ".section__title",
  ".section__intro",
  ".project",
  ".skill-group",
  ".credential-group",
  ".timeline li",
  ".contact__info",
  ".contact__form",
];

revealGroups.forEach((selector) => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--delay", `${Math.min(i, 4) * 0.1}s`);
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        revealObserver.unobserve(entry.target); // animate only the first time
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ---------- Contact form ----------
const form = document.querySelector(".contact__form");
const status = document.querySelector(".form-status");
const contactEmail = document
  .querySelector(".contact__email")
  .getAttribute("href")
  .replace("mailto:", "");

function showStatus(message, type) {
  status.textContent = message;
  status.className = `form-status is-${type}`;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);

  // Formspree not set up yet: open the visitor's email app instead
  if (form.action.includes("YOUR_FORM_ID")) {
    const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  showStatus("Sending…", "success");

  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    form.reset();
    showStatus("Thanks! Your message was sent.", "success");
  } catch {
    showStatus(`Something went wrong. Please email me at ${contactEmail}.`, "error");
  } finally {
    button.disabled = false;
  }
});

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();