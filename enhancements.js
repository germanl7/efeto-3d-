/* EFECTO 3D — microinteracciones cinematográficas */
(() => {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const progress = document.createElement("div");
  progress.id = "fx-scroll-progress";
  progress.setAttribute("aria-hidden","true");
  progress.innerHTML = "<span></span>";
  document.body.prepend(progress);
  const bar = progress.firstElementChild;
  let ticking = false;
  const updateProgress = () => {
    const max = root.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; }
  }, {passive:true});
  updateProgress();

  const revealTargets = document.querySelectorAll(
    ".section-heading,.effect-card,.carousel-shell,.lab-preview,.control-panel,.playground-stage,.playground-controls,.code-panel,.feature-item,.final-cta"
  );
  revealTargets.forEach((el,i) => {
    el.classList.add("fx-reveal");
    if (el.matches(".effect-card,.feature-item")) el.classList.add("fx-reveal-delay-" + (i%4));
  });
  if ("IntersectionObserver" in window && !reduce) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fx-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:.12,rootMargin:"0px 0px -35px 0px"});
    revealTargets.forEach(el => observer.observe(el));
  } else revealTargets.forEach(el => el.classList.add("fx-visible"));

  const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => {
            const active = a.getAttribute("href") === "#" + entry.target.id;
            a.classList.toggle("is-active",active);
            if (active) a.setAttribute("aria-current","location");
            else a.removeAttribute("aria-current");
          });
        }
      });
    }, {rootMargin:"-28% 0px -62% 0px"});
    sections.forEach(section => sectionObserver.observe(section));
  }

  if (!reduce && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    document.querySelectorAll(".effect-card").forEach(card => {
      card.addEventListener("pointermove", event => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--pointer-x", ((event.clientX-r.left)/r.width*100)+"%");
        card.style.setProperty("--pointer-y", ((event.clientY-r.top)/r.height*100)+"%");
      }, {passive:true});
    });
  }
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      const nav = document.querySelector(".nav-links");
      const toggle = document.getElementById("menu-toggle");
      if (nav?.classList.contains("open")) {
        nav.classList.remove("open");
        toggle?.setAttribute("aria-expanded","false");
        if (toggle) toggle.textContent = "☰";
      }
    }
  });
})();
