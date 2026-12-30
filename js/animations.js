/* ==========================================================================
   Dear Apollo — Subtle Scroll Reveals & Bookmark Nav Controller
   Respects prefers-reduced-motion. Zero scroll hijacking.
   ========================================================================== */

window.DearApolloAnimations = (function () {
  function initReveals() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll(".reveal-on-scroll, .polaroid, #bouquet-stage");

    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => {
        el.classList.add("is-visible", "is-revealed");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === "bouquet-stage") {
              entry.target.classList.add("is-revealed");
            } else {
              entry.target.classList.add("is-visible");
            }
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.08
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initBookmarkNav() {
    const nav = document.getElementById("site-nav");
    const intro = document.getElementById("intro");
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".site-nav__link"));
    if (!nav || !sections.length) return;

    function updateNavState() {
      const scrollY = window.scrollY;
      const introThreshold = intro ? intro.offsetHeight * 0.48 : 260;

      nav.classList.toggle("is-visible", scrollY > introThreshold);

      const probeY = scrollY + Math.min(window.innerHeight * 0.36, 260);
      let activeSection = sections[0];

      for (const section of sections) {
        const top = section.offsetTop;
        if (probeY >= top) {
          activeSection = section;
        }
      }

      const isDark = activeSection?.dataset.navTheme === "dark";
      nav.classList.toggle("is-dark", isDark);

      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.section === activeSection?.id);
      });
    }

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          updateNavState();
          ticking = false;
        });
      },
      { passive: true }
    );

    window.addEventListener("resize", updateNavState, { passive: true });
    updateNavState();
  }

  function init() {
    initReveals();
    initBookmarkNav();
  }

  return { init };
})();
