# Dear Apollo

A personal, single-page interactive digital bouquet and note from Nelson to Apollo — styled like a warm, handcrafted botanical scrapbook.

Everything works right away with intentional dotted placeholders. Once your drawings are ready, drop the transparent PNG files into `assets/stickers/` and they appear automatically — no code edits required.

---

## Quick Start

Because it's built with plain HTML5, CSS, and Vanilla JavaScript (zero build step, zero npm install), you can run it in seconds:

- **Option 1 — Open directly:** Double-click `index.html` to open it in your browser.
- **Option 2 — Local server (recommended when checking assets):**
  ```bash
  cd dear-apollo
  python3 -m http.server 8000
  ```
  Then visit `http://localhost:8000`.

---

## Folder Structure

```text
dear-apollo/
├── index.html
├── README.md
├── assets/
│   ├── stickers/              # Drop your transparent PNG drawings here
│   ├── memories/              # Optional Polaroid photos (memory-01.jpg .. memory-03.jpg)
│   │   └── placeholder-photos/
│   └── textures/              # Optional custom paper/grain overlays
├── css/
│   └── style.css
└── js/
    ├── bouquet.js             # Centralized sticker list, positions & personal messages
    ├── animations.js          # Scroll reveals & bookmark nav behavior
    └── main.js                # Asset placeholder swapper & gift CTA transition
```

---

## Replacing Stickers (Illustration-Ready Guide)

Draw each illustration on a **transparent background** as a **PNG** at **2× the display size** so it stays crisp on Retina/mobile screens. Leave captions out of the drawings — the website renders all labels in `Caveat`.

| Filename (`assets/stickers/`) | Where it appears | Recommended 2× PNG size | Subject |
| --- | --- | --- | --- |
| `sun-character.png` | Section 01 — Intro | `420×420px` | Smiling sun character |
| `sun.png` | Section 02 — Accent charm | `220×220px` | Small smiling sun |
| `sunflower.png` | Section 02 — Bouquet center & Footer | `340×340px` | Sunflower |
| `mcflurry.png` | Section 02 — Bouquet | `240×270px` | McFlurry |
| `mcchicken.png` | Section 02 — Bouquet | `260×220px` | BBQ-glazed McChicken |
| `strawberry-matcha.png` | Section 02 — Bouquet | `230×280px` | Strawberry matcha latte |
| `coffee-cup.png` | Section 02 — Bouquet | `230×260px` | Coffee / Rancho |
| `fireworks.png` | Section 02 — Bouquet | `240×240px` | Fireworks |
| `church.png` | Section 02 — Bouquet | `240×250px` | Small church |
| `cassette.png` | Section 02 — Bouquet | `260×190px` | Cassette / laughter |
| `maxim.png` | Section 02 — Bouquet | `240×200px` | Maxim reference |
| `neust.png` | Section 02 — Bouquet | `230×230px` | NEUST university reference |
| `moon.png` | Section 02 — Bouquet & Section 03 — Midnight Club | `230×230px` | Crescent moon |
| `friendship-illustration.png` | Section 04 — Something I Appreciate | `460×460px` | Two friendly characters (sun & sunflower) |

**How the auto-swap works:**
`js/main.js` listens to `load` / `error` events on every image slot. While a PNG is missing, the dotted placeholder box stays visible and the broken image icon is hidden. The moment you save a matching filename inside `assets/stickers/` and refresh, the real drawing replaces the placeholder automatically with `object-fit: contain`.

### Optional Polaroid photos (Section 03 — The Midnight Club)

If you ever want to add real photos inside the three Polaroid frames, place them here:
- `assets/memories/memory-01.jpg` (late-night meetups)
- `assets/memories/memory-02.jpg` (the laugh)
- `assets/memories/memory-03.jpg` (little adventures)

Suggested crop ratio: `4 : 3.4` (landscape).

---

## Editing Text & Bouquet Positions

- **Bouquet items, messages, desktop positions (`x`, `y`), tilts, and sizes:** edit the `bouquetItems` array at the top of `js/bouquet.js`.
- **Intro, Midnight Club, Appreciation, Letter, and Footer copy:** edit directly in `index.html`.
- **Colors & fonts:** all design tokens live in `:root` at the top of `css/style.css`.

---

## Accessibility & Tech Notes

- Works with keyboard navigation (`Tab`, `Enter`/`Space`, `ArrowLeft`/`ArrowRight` inside open notes, `Escape` to close).
- Desktop shows an anchored paper note beside the selected sticker; mobile switches automatically to a bottom sheet with large touch targets.
- Honors `prefers-reduced-motion`.
- Uses subtle inline SVG cotton-paper grain (zero external image requests). Fonts load from Google Fonts (`Nunito` & `Caveat`) with clean local fallbacks.
- No backend, no tracking, no analytics, and no forced forgiveness button or form.
