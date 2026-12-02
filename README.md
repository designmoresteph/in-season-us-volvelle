# In Season — Make Your Own U.S. Seasonal Harvest Volvelle

<p align="center">
  <img src="assets/california-harvest-isometric-transparent.gif" alt="In Season isometric paper volvelle assembling and spinning" width="420" />
</p>

An open-source, printable **paper volvelle** (a 13th-century rotating analog paper computer) showing what fruits and vegetables are in season in your U.S. city each month—illustrated with **115 bespoke Nano Banana 3 botanical risograph sprites** and engineered to print at exact **1:1 scale on `8.5" × 11"` US Letter cardstock**.

---

## Visual Preview — Isometric Assembly & Base Harvest Wheel

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/california-harvest-isometric-exploded.png" alt="Exploded 3D isometric stack view" width="320" /><br/>
      <sub><strong>3D Isometric Layer Stack</strong> — Base Wheel + Olive Cover + 3/16&Prime; Brass Eyelet</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/california-harvest-bottom-layer.png" alt="12-month botanical risograph base harvest wheel" width="320" /><br/>
      <sub><strong>12-Month Harvest Wheel</strong> — 120 Botanical Risograph Slots (4&middot;3&middot;2&middot;1 Pyramid)</sub>
    </td>
  </tr>
</table>

---

## Option 1: Make Yours Conversationally in Chat (Recommended)

Open this repository in **Google Antigravity** (or any AI coding agent) and paste this into chat:

> **"Read `PROMPT.md` and guide me step by step to make my own seasonal harvest volvelle."**

The agent will walk you through the whole experience in chat:
1. Ask for your **U.S. city** (to tailor your local climate harvest calendar, cover state outline, city pin, and local *"Did You Know?"* fact).
2. Ask which **fruits & vegetables you love** (to include) or **dislike / are allergic to** (to exclude).
3. Use our **115 bundled Nano Banana 3 illustrations**—and generate matching new produce sprites or a custom linocut state map with **Nano Banana 3** if needed.
4. Let you pick your **cover cardstock color** and export your **3-page 1:1 `8.5" × 11"` printable PDF**.

---

## Option 2: Interactive Web Builder & Easy 1:1 Print Page

- **Full Interactive Builder (`index.html`)** — Pick any of the 50 U.S. states + D.C., include/exclude produce, customize the cover, spin in 2D/3D, and print directly as a 1:1 PDF.
- **Easy 1:1 Print Page (`print.html`)** — Zero-clutter 3-page `8.5" × 11"` print sheet viewer (supports URL params like `print.html?state=NY&color=%23263B4D`!).
- **Ready-to-Print Sample PDF:** [`In-Season-Northern-California-Volvelle-Print.pdf`](./In-Season-Northern-California-Volvelle-Print.pdf) (`8.5" × 11"` US Letter, 3 pages, 100% scale).

```bash
python3 -m http.server 8000
# Builder:    http://localhost:8000/index.html
# Easy Print: http://localhost:8000/print.html
```

---

## What’s Inside This Repo

| Path | Description |
| :--- | :--- |
| [`PROMPT.md`](./PROMPT.md) | **Master conversational agent guide** + all **Nano Banana 3** prompts (produce sprites, custom state linocut maps), color palettes, and 1:1 PDF export instructions |
| [`index.html`](./index.html) | Interactive 2D / 3D isometric web volvelle maker + Include/Exclude produce picker |
| [`print.html`](./print.html) | **Easy 1:1 Print PDF page** — instant 3-page `8.5" × 11"` cardstock print sheets for any U.S. state |
| [`In-Season-Northern-California-Volvelle-Print.pdf`](./In-Season-Northern-California-Volvelle-Print.pdf) | Ready-to-print 3-page 1:1 sample PDF (`Ø 8.40"` base / `Ø 7.95"` cover) |
| [`volvelle-engine.js`](./volvelle-engine.js) | Pure SVG polar layout engine (`4·3·2·1` pyramid geometry, 30° aperture mask, vectorized `In Season` wordmark) |
| [`data/produce-data.js`](./data/produce-data.js) | Complete 115-item botanical catalog, 11 U.S. climate calendars, and all 50 U.S. states + D.C. outlines & facts |
| [`assets/nano-produce/`](./assets/nano-produce) | All **115 transparent PNG botanical risograph produce illustrations** + `california_map_nano.png` |
| [`assets/california-harvest-isometric-transparent.gif`](./assets/california-harvest-isometric-transparent.gif) | Transparent-background 3D isometric assembly + full-year spin GIF |
| [`assets/california-harvest-isometric-exploded.png`](./assets/california-harvest-isometric-exploded.png) | High-res transparent PNG of the exploded 3D isometric stack |
| [`assets/california-harvest-bottom-layer.png`](./assets/california-harvest-bottom-layer.png) | High-res transparent PNG of the 12-month base harvest wheel |

---

## Physical Print & Assembly Spec

- **Paper:** `8.5" × 11"` US Letter heavy matte cardstock (`65–110 lb` cover / `176–200 gsm`)
- **Printer Scale:** **100% / Actual Size** (never *Fit to Page*)
- **Finished Diameter:** `Ø 8.40"` Base Wheel · `Ø 7.95"` Die-Cut Cover Plate
- **Hardware:** One `3/16"` brushed brass eyelet (or paper brad) punched through the center crosshairs

---

Made with **Google Antigravity** × **Nano Banana 3**.
