/* ==========================================================================
   Dear Apollo — App Initialization & Asset Placeholder System
   Automatically swaps dotted placeholders for real illustrations/photos
   the moment matching files are placed in `assets/stickers/` or `assets/memories/`.
   ========================================================================== */

(function () {
  function bindAssetSlot(slotEl) {
    const img = slotEl.querySelector("img");
    if (!img) return;

    function markLoaded() {
      slotEl.classList.remove("is-placeholder");
      slotEl.classList.add("is-loaded");
    }

    function markMissing() {
      slotEl.classList.remove("is-loaded");
      slotEl.classList.add("is-placeholder");
    }

    img.addEventListener("load", markLoaded);
    img.addEventListener("error", markMissing);

    // Handle images already settled before listeners attached (e.g., cache)
    if (img.complete) {
      if (img.naturalWidth > 0) {
        markLoaded();
      } else {
        markMissing();
      }
    }
  }

  function initAssetSlots() {
    document.querySelectorAll("[data-sticker-slot], [data-photo-slot]").forEach(bindAssetSlot);
  }

  function initOpenGiftButton() {
    const btn = document.getElementById("open-gift-btn");
    const bouquetSection = document.getElementById("bouquet");
    const bouquetStage = document.getElementById("bouquet-stage");
    const bouquetHeading = document.getElementById("bouquet-heading");
    if (!btn || !bouquetSection) return;

    btn.addEventListener("click", () => {
      if (bouquetStage) {
        bouquetStage.classList.add("is-revealed");
      }

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      bouquetSection.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start"
      });

      window.setTimeout(
        () => {
          if (bouquetHeading) {
            bouquetHeading.focus({ preventScroll: true });
          }
        },
        prefersReduced ? 0 : 520
      );
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.DearApolloBouquet?.init();
    initAssetSlots();
    initOpenGiftButton();
    window.DearApolloAnimations?.init();
  });
})();
