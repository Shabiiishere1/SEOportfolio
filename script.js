/* ============================================
   Muhammad Shahbaz - SEO Portfolio
   script.js — All Interactions
   ============================================ */

"use strict";

/* ---- PRELOADER ---- */
window.addEventListener("load", () => {
  const pre = document.getElementById("preloader");
  setTimeout(() => {
    pre.classList.add("hide");
    setTimeout(() => pre.remove(), 600);
  }, 1800);
});

/* ---- THEME TOGGLE ---- */
(function () {
  const btn = document.getElementById("theme-btn");
  const icon = document.getElementById("theme-icon");
  const root = document.documentElement;
  const saved = localStorage.getItem("ms-theme") || "dark";
  root.setAttribute("data-theme", saved);
  updateIcon(saved);

  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ms-theme", next);
    updateIcon(next);
  });

  function updateIcon(t) {
    icon.className = t === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
})();

/* ---- NAVBAR & PROGRESS ---- */
(function () {
  const nav = document.getElementById("navbar");
  const bar = document.getElementById("progress-line");
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;

    // Scrolled class
    nav.classList.toggle("scrolled", scrolled > 50);

    // Progress bar
    bar.style.width = ((scrolled / total) * 100) + "%";

    // Active link
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      const bottom = top + sec.offsetHeight;
      const id = sec.getAttribute("id");
      links.forEach(link => {
        if (link.getAttribute("href") === "#" + id) {
          link.classList.toggle("active", scrolled >= top && scrolled < bottom);
        }
      });
    });
  }, { passive: true });
})();

/* ---- MOBILE MENU ---- */
(function () {
  const ham = document.getElementById("hamburger");
  const menu = document.getElementById("mobile-menu");
  const overlay = document.getElementById("mobile-overlay");

  function open() {
    ham.classList.add("active");
    ham.setAttribute("aria-expanded", "true");
    menu.classList.add("open");
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function close() {
    ham.classList.remove("active");
    ham.setAttribute("aria-expanded", "false");
    menu.classList.remove("open");
    overlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  ham.addEventListener("click", () => menu.classList.contains("open") ? close() : open());
  overlay.addEventListener("click", close);
  menu.querySelectorAll(".mob-link").forEach(l => l.addEventListener("click", close));
})();

/* ---- SMOOTH SCROLL ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    if (id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 75, behavior: "smooth" });
  });
});

/* ---- TYPING EFFECT ---- */
(function () {
  const el = document.getElementById("typed-out");
  if (!el) return;

  const words = [
    "SEO Specialist",
    "Keyword Researcher",
    "Technical SEO Analyst",
    "Link Builder",
    "Local SEO Expert",
    "Content SEO Strategist"
  ];

  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);

    let speed = deleting ? 40 : 90;

    if (!deleting && ci > word.length) {
      speed = 2200;
      deleting = true;
    } else if (deleting && ci < 0) {
      deleting = false;
      ci = 0;
      wi = (wi + 1) % words.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }

  setTimeout(type, 900);
})();

/* ---- SCROLL REVEAL ---- */
(function () {
  const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  els.forEach(el => obs.observe(el));
})();

/* ---- ANIMATED COUNTERS ---- */
(function () {
  function runCounter(el) {
    const target = parseInt(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    const dur = 1600;
    const start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.floor(ease * target) + suffix;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { runCounter(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll("[data-count]").forEach(c => obs.observe(c));
})();

/* ---- SKILL BARS ---- */
(function () {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => { e.target.style.width = e.target.dataset.width + "%"; }, 250);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".skill-bar-fill").forEach(f => obs.observe(f));
})();

/* ---- CHART FILLS ---- */
(function () {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => { e.target.style.width = e.target.dataset.width + "%"; }, 350);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll(".chart-fill").forEach(f => obs.observe(f));
})();

/* ---- CONTACT FORM ---- */
(function () {
  const form = document.getElementById("contact-form");
  const btn = document.getElementById("f-submit-btn");
  const ok = document.getElementById("form-ok");
  if (!form) return;

  // Add shake keyframe
  const s = document.createElement("style");
  s.textContent = `@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}`;
  document.head.appendChild(s);

  function shake() {
    btn.style.animation = "none";
    btn.offsetHeight; // reflow
    btn.style.animation = "shake 0.4s ease";
    setTimeout(() => btn.style.animation = "", 500);
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("f-name").value.trim();
    const email = document.getElementById("f-email").value.trim();
    const service = document.getElementById("f-service").value;
    const msg = document.getElementById("f-msg").value.trim();

    if (!name || !email || !service || !msg) { shake(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { shake(); return; }

    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    setTimeout(() => {
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Sent!';
      btn.style.background = "#10b981";
      ok.style.display = "block";
      form.reset();

      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
        btn.style.background = "";
        ok.style.display = "none";
      }, 4000);
    }, 1500);
  });
})();

/* ---- BACK TO TOP ---- */
(function () {
  const btn = document.getElementById("back-top");
  if (!btn) return;
  window.addEventListener("scroll", () => btn.classList.toggle("show", window.scrollY > 400), { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();

/* ---- ESC closes mobile menu ---- */
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && document.getElementById("mobile-menu")?.classList.contains("open")) {
    document.getElementById("hamburger").click();
  }
});

/* ---- SOFT TILT EFFECT (desktop only) ---- */
if (!window.matchMedia("(hover: none)").matches) {
  document.querySelectorAll(".skill-card, .tool-card, .svc-card").forEach(card => {
    card.addEventListener("mousemove", function (e) {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      card.style.transform = `translateY(-4px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

console.log("%c Muhammad Shahbaz — SEO Specialist Portfolio", "color:#6d66f0;font-size:14px;font-weight:bold;");
