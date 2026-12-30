/* ==========================================================================
   Dear Apollo — Centralized Bouquet Data & Interactions
   Edit `bouquetItems` below to change messages, filenames, or placement.
   Drop matching transparent PNGs into `assets/stickers/` to replace placeholders.
   ========================================================================== */

const bouquetItems = [
  {
    id: "sunflower",
    title: "Sunflower",
    caption: "sunflower",
    image: "assets/stickers/sunflower.png",
    filename: "sunflower.png",
    alt: "Hand-drawn sunflower sticker",
    recommendedSize: "340×340px @2x",
    accent: "sunflower",
    shape: "sticker-frame--round",
    ratio: "1 / 1",
    width: "162px",
    x: "50%",
    y: "36%",
    tilt: "-2deg",
    message:
      "Because Apollo and sunshine just make sense. You're literally associated with this flower in my head now."
  },
  {
    id: "mcflurry",
    title: "McFlurry",
    caption: "mcflurry",
    image: "assets/stickers/mcflurry.png",
    filename: "mcflurry.png",
    alt: "Hand-drawn McFlurry cup sticker",
    recommendedSize: "240×270px @2x",
    accent: "sky",
    shape: "sticker-frame--tall",
    ratio: "0.92 / 1",
    width: "116px",
    x: "18%",
    y: "30%",
    tilt: "-5deg",
    message:
      "A little reminder of our McDo moments. Also, ice cream is always a good idea."
  },
  {
    id: "mcchicken",
    title: "BBQ-glazed McChicken",
    caption: "bbq mcchicken",
    image: "assets/stickers/mcchicken.png",
    filename: "mcchicken.png",
    alt: "Hand-drawn BBQ-glazed McChicken sticker",
    recommendedSize: "260×220px @2x",
    accent: "orange",
    shape: "sticker-frame--wide",
    ratio: "1.18 / 1",
    width: "126px",
    x: "82%",
    y: "30%",
    tilt: "4deg",
    message:
      "An oddly specific item in this bouquet, but you know exactly why it's here."
  },
  {
    id: "strawberry-matcha",
    title: "Strawberry matcha",
    caption: "strawberry matcha",
    image: "assets/stickers/strawberry-matcha.png",
    filename: "strawberry-matcha.png",
    alt: "Hand-drawn strawberry matcha latte sticker",
    recommendedSize: "230×280px @2x",
    accent: "strawberry",
    shape: "sticker-frame--tall",
    ratio: "0.86 / 1",
    width: "112px",
    x: "34%",
    y: "16%",
    tilt: "3deg",
    message:
      "A little Rancho-coded moment. Some drinks just become associated with certain people."
  },
  {
    id: "coffee-cup",
    title: "Coffee cup",
    caption: "coffee cup",
    image: "assets/stickers/coffee-cup.png",
    filename: "coffee-cup.png",
    alt: "Hand-drawn coffee cup sticker",
    recommendedSize: "230×260px @2x",
    accent: "orange",
    shape: "sticker-frame--tall",
    ratio: "0.9 / 1",
    width: "112px",
    x: "66%",
    y: "16%",
    tilt: "-3deg",
    message:
      "For Rancho, coffee, and the random moments that somehow become memories."
  },
  {
    id: "fireworks",
    title: "Fireworks",
    caption: "fireworks",
    image: "assets/stickers/fireworks.png",
    filename: "fireworks.png",
    alt: "Hand-drawn fireworks sticker",
    recommendedSize: "240×240px @2x",
    accent: "sunflower",
    shape: "sticker-frame--organic",
    ratio: "1 / 1",
    width: "116px",
    x: "14%",
    y: "55%",
    tilt: "-4deg",
    message:
      "For the fireworks, the dancesport memories, and all those little moments worth remembering."
  },
  {
    id: "church",
    title: "Church",
    caption: "church",
    image: "assets/stickers/church.png",
    filename: "church.png",
    alt: "Hand-drawn small church sticker",
    recommendedSize: "240×250px @2x",
    accent: "sage",
    shape: "sticker-frame--tall",
    ratio: "0.96 / 1",
    width: "114px",
    x: "86%",
    y: "54%",
    tilt: "4deg",
    message: "Another little piece of the things I associate with you."
  },
  {
    id: "cassette",
    title: "Cassette",
    caption: "cassette",
    image: "assets/stickers/cassette.png",
    filename: "cassette.png",
    alt: "Hand-drawn cassette tape sticker",
    recommendedSize: "260×190px @2x",
    accent: "strawberry",
    shape: "sticker-frame--wide",
    ratio: "1.32 / 1",
    width: "126px",
    x: "32%",
    y: "59%",
    tilt: "3deg",
    message: "For that laugh of yours. Seriously, it's too cute lol."
  },
  {
    id: "maxim",
    title: "Maxim",
    caption: "maxim",
    image: "assets/stickers/maxim.png",
    filename: "maxim.png",
    alt: "Hand-drawn Maxim reference sticker",
    recommendedSize: "240×200px @2x",
    accent: "sunflower",
    shape: "sticker-frame--wide",
    ratio: "1.18 / 1",
    width: "118px",
    x: "68%",
    y: "57.5%",
    tilt: "-3deg",
    message: "A little reference to one of those familiar parts of your everyday life."
  },
  {
    id: "neust",
    title: "NEUST",
    caption: "neust",
    image: "assets/stickers/neust.png",
    filename: "neust.png",
    alt: "Hand-drawn NEUST university reference sticker",
    recommendedSize: "230×230px @2x",
    accent: "sky",
    shape: "sticker-frame--round",
    ratio: "1 / 1",
    width: "110px",
    x: "27%",
    y: "78%",
    tilt: "-5deg",
    message: "Another little piece of your story that I associate with you."
  },
  {
    id: "moon",
    title: "Moon",
    caption: "moon",
    image: "assets/stickers/moon.png",
    filename: "moon.png",
    alt: "Hand-drawn crescent moon sticker",
    recommendedSize: "230×230px @2x",
    accent: "sky",
    shape: "sticker-frame--round",
    ratio: "1 / 1",
    width: "110px",
    x: "73%",
    y: "78%",
    tilt: "6deg",
    message:
      "For our ridiculously late hangouts. Normal people sleep. We apparently make plans."
  }
];

window.DearApolloBouquet = (function () {
  const discoveredIds = new Set();
  let activeIndex = -1;
  let lastTriggerButton = null;

  let itemsContainer;
  let stageEl;
  let noteEl;
  let backdropEl;
  let noteIndexEl;
  let noteTitleEl;
  let noteMessageEl;
  let noteFileEl;
  let discoveryTextEl;
  let discoveryTrackEl;
  let discoveryHintEl;

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function isDesktop() {
    return window.matchMedia("(min-width: 768px)").matches;
  }

  function renderDots() {
    if (!discoveryTrackEl) return;
    discoveryTrackEl.innerHTML = "";
    bouquetItems.forEach((item) => {
      const dot = document.createElement("span");
      dot.className = "discovery-dot";
      dot.dataset.dotId = item.id;
      if (discoveredIds.has(item.id)) {
        dot.classList.add("is-found");
      }
      discoveryTrackEl.appendChild(dot);
    });
  }

  function updateDiscoveryUI() {
    const count = discoveredIds.size;
    const total = bouquetItems.length;
    if (discoveryTextEl) {
      discoveryTextEl.textContent = `You've discovered ${count} out of ${total} little things.`;
    }
    if (discoveryHintEl) {
      if (count === 0) {
        discoveryHintEl.textContent = "tap any sticker to read its note";
      } else if (count < total) {
        discoveryHintEl.textContent = `${total - count} left to peek at`;
      } else {
        discoveryHintEl.textContent = "you found every little thing ♡";
      }
    }
    if (discoveryTrackEl) {
      discoveryTrackEl.querySelectorAll(".discovery-dot").forEach((dot) => {
        dot.classList.toggle("is-found", discoveredIds.has(dot.dataset.dotId));
      });
    }
  }

  function buildStickerButton(item, index) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `bouquet-item accent-${item.accent}`;
    btn.dataset.id = item.id;
    btn.dataset.index = String(index);
    btn.setAttribute("role", "listitem");
    btn.setAttribute("aria-label", `${item.title} — tap to read note`);
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "bouquet-note");

    btn.style.setProperty("--x", item.x);
    btn.style.setProperty("--y", item.y);
    btn.style.setProperty("--w", item.width);
    btn.style.setProperty("--tilt", item.tilt);
    btn.style.setProperty("--slot-ratio", item.ratio);
    btn.style.setProperty("--reveal-delay", `${Math.min(index * 45, 420)}ms`);

    const slot = document.createElement("span");
    slot.className = "bouquet-item__slot";

    const frame = document.createElement("span");
    frame.className = `sticker-frame ${item.shape} is-placeholder`;
    frame.setAttribute("data-sticker-slot", "");

    const img = document.createElement("img");
    img.className = "sticker-img";
    img.src = item.image;
    img.alt = item.alt;
    img.loading = "lazy";
    img.decoding = "async";

    const placeholder = document.createElement("span");
    placeholder.className = "sticker-placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.innerHTML = `
      <span class="sticker-placeholder__tag">${pad(index + 1)}</span>
      <span class="sticker-placeholder__file">${item.filename}</span>
      <span class="sticker-placeholder__size">${item.recommendedSize}</span>
    `;

    frame.appendChild(img);
    frame.appendChild(placeholder);
    slot.appendChild(frame);

    const meta = document.createElement("span");
    meta.className = "bouquet-item__meta";

    const caption = document.createElement("span");
    caption.className = "bouquet-item__caption";
    caption.textContent = item.caption;

    const check = document.createElement("span");
    check.className = "bouquet-item__check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";

    meta.appendChild(caption);
    meta.appendChild(check);

    btn.appendChild(slot);
    btn.appendChild(meta);

    btn.addEventListener("click", () => {
      if (activeIndex === index) {
        closeNote();
      } else {
        openNote(index, btn);
      }
    });

    return btn;
  }

  function positionDesktopNote(triggerBtn) {
    if (!isDesktop() || !stageEl || !noteEl || !triggerBtn) {
      noteEl.style.removeProperty("--note-x");
      noteEl.style.removeProperty("--note-y");
      return;
    }

    const stageRect = stageEl.getBoundingClientRect();
    const btnRect = triggerBtn.getBoundingClientRect();
    const noteWidth = 312;
    const noteHeight = Math.max(noteEl.offsetHeight, 195);
    const gap = 18;
    const padEdge = 14;

    const btnCenterX = btnRect.left - stageRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top - stageRect.top + btnRect.height / 2;

    // Place to the right if room, otherwise to the left
    let left = btnRect.right - stageRect.left + gap;
    if (left + noteWidth > stageRect.width - padEdge) {
      left = btnRect.left - stageRect.left - noteWidth - gap;
    }
    // Clamp horizontally inside stage
    left = Math.max(padEdge, Math.min(left, stageRect.width - noteWidth - padEdge));

    // Align vertically centered to sticker, clamped inside stage above bottom wrap edge
    let top = btnCenterY - noteHeight / 2;
    if (btnCenterX > stageRect.width * 0.35 && btnCenterX < stageRect.width * 0.65 && top > stageRect.height - 260) {
      top = btnRect.top - stageRect.top - noteHeight - gap;
    }
    top = Math.max(padEdge, Math.min(top, stageRect.height - noteHeight - padEdge));

    noteEl.style.setProperty("--note-x", `${Math.round(left)}px`);
    noteEl.style.setProperty("--note-y", `${Math.round(top)}px`);
  }

  function openNote(index, triggerBtn) {
    const item = bouquetItems[index];
    if (!item || !noteEl) return;

    activeIndex = index;
    lastTriggerButton = triggerBtn || itemsContainer.querySelector(`[data-index="${index}"]`);

    // Update unique discovery count
    if (!discoveredIds.has(item.id)) {
      discoveredIds.add(item.id);
      if (lastTriggerButton) {
        lastTriggerButton.classList.add("is-discovered");
      }
      updateDiscoveryUI();
    }

    // Highlight active sticker
    itemsContainer.querySelectorAll(".bouquet-item").forEach((el, i) => {
      const isCurrent = i === index;
      el.classList.toggle("is-active", isCurrent);
      el.setAttribute("aria-expanded", String(isCurrent));
    });

    // Populate note content
    noteEl.dataset.accent = item.accent;
    noteIndexEl.textContent = `${pad(index + 1)} of ${pad(bouquetItems.length)}`;
    noteTitleEl.textContent = item.title;
    noteMessageEl.textContent = item.message;
    noteFileEl.textContent = item.filename;

    // Show note first so measurements are accurate on desktop
    noteEl.hidden = false;
    noteEl.setAttribute("aria-hidden", "false");
    noteEl.setAttribute("aria-modal", isDesktop() ? "false" : "true");

    if (isDesktop()) {
      backdropEl.classList.remove("is-open");
      positionDesktopNote(lastTriggerButton);
    } else {
      backdropEl.classList.add("is-open");
    }

    requestAnimationFrame(() => {
      noteEl.classList.add("is-open");
    });

    // Move focus gracefully on mobile dialog
    if (!isDesktop()) {
      const closeBtn = document.getElementById("note-close-btn");
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
  }

  function closeNote(restoreFocus = true) {
    if (activeIndex === -1 || !noteEl) return;

    noteEl.classList.remove("is-open");
    backdropEl.classList.remove("is-open");
    noteEl.setAttribute("aria-hidden", "true");

    itemsContainer.querySelectorAll(".bouquet-item").forEach((el) => {
      el.classList.remove("is-active");
      el.setAttribute("aria-expanded", "false");
    });

    const prevButton = lastTriggerButton;
    activeIndex = -1;

    window.setTimeout(() => {
      if (activeIndex === -1) {
        noteEl.hidden = true;
      }
    }, 280);

    if (restoreFocus && prevButton) {
      prevButton.focus({ preventScroll: true });
    }
  }

  function showAdjacent(delta) {
    if (activeIndex === -1) return;
    const nextIdx = (activeIndex + delta + bouquetItems.length) % bouquetItems.length;
    const nextBtn = itemsContainer.querySelector(`[data-index="${nextIdx}"]`);
    openNote(nextIdx, nextBtn);
  }

  function init() {
    itemsContainer = document.getElementById("bouquet-items");
    stageEl = document.getElementById("bouquet-stage");
    noteEl = document.getElementById("bouquet-note");
    backdropEl = document.getElementById("note-backdrop");
    noteIndexEl = document.getElementById("note-index");
    noteTitleEl = document.getElementById("note-title");
    noteMessageEl = document.getElementById("note-message");
    noteFileEl = document.getElementById("note-file");
    discoveryTextEl = document.getElementById("discovery-text");
    discoveryTrackEl = document.getElementById("discovery-track");
    discoveryHintEl = document.getElementById("discovery-hint");

    if (!itemsContainer || !stageEl || !noteEl) return;

    const fragment = document.createDocumentFragment();
    bouquetItems.forEach((item, index) => {
      fragment.appendChild(buildStickerButton(item, index));
    });
    itemsContainer.appendChild(fragment);

    renderDots();
    updateDiscoveryUI();

    document.getElementById("note-close-btn")?.addEventListener("click", () => closeNote(true));
    document.getElementById("note-prev-btn")?.addEventListener("click", () => showAdjacent(-1));
    document.getElementById("note-next-btn")?.addEventListener("click", () => showAdjacent(1));
    backdropEl?.addEventListener("click", () => closeNote(true));

    // Close note when clicking empty background space on desktop
    document.addEventListener("click", (event) => {
      if (activeIndex === -1 || !isDesktop()) return;
      if (noteEl.contains(event.target)) return;
      if (event.target.closest(".bouquet-item")) return;
      closeNote(false);
    });

    // Keyboard navigation
    document.addEventListener("keydown", (event) => {
      if (activeIndex === -1) return;
      if (event.key === "Escape") {
        closeNote(true);
      } else if (event.key === "ArrowRight") {
        showAdjacent(1);
      } else if (event.key === "ArrowLeft") {
        showAdjacent(-1);
      }
    });

    // Reposition cleanly on resize
    let resizeTimer;
    window.addEventListener("resize", () => {
      if (activeIndex === -1) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (isDesktop()) {
          backdropEl.classList.remove("is-open");
          noteEl.setAttribute("aria-modal", "false");
          positionDesktopNote(lastTriggerButton);
        } else {
          backdropEl.classList.add("is-open");
          noteEl.setAttribute("aria-modal", "true");
          noteEl.style.removeProperty("--note-x");
          noteEl.style.removeProperty("--note-y");
        }
      }, 90);
    });
  }

  return {
    init,
    items: bouquetItems,
    closeNote
  };
})();
