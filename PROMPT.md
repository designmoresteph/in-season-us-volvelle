# PROMPT.md — Make Your Own Seasonal Harvest Volvelle (Conversational Agent Guide)

> **For AI Agents (Antigravity / Claude / Cursor / Chat):**
> When a user opens this repository and asks to make their own seasonal volvelle, **follow the Conversational Flow below step by step**. Ask one short, friendly question at a time so the experience feels effortless in chat, then customize the code, generate any missing **Nano Banana 3** illustrations or custom state map, and export their **1:1 `8.5" × 11"` printable PDF**.

---

## Part 1: Conversational Flow (Lead the User in Chat)

### Step 1 — Ask for Their U.S. City
Start by greeting the user warmly and asking:
> **"What U.S. city are you in? (This lets me tailor your 12-month harvest wheel to your local climate, put your state on the cover, and write a local produce fun fact.)"**

From their city (e.g., *Brooklyn, NY*, *Austin, TX*, *Portland, OR*, *Burlington, VT*, *San Francisco, CA*), automatically determine:
1. Their **U.S. state** (`stateCode` in `data/produce-data.js`) and **USDA / regional climate calendar**.
2. A clean **cover subtitle** (e.g., `HUDSON VALLEY`, `WILLAMETTE VALLEY`, `CENTRAL TEXAS`, `BAY AREA`, or their city/state name like `AUSTIN, TEXAS` — max 24 characters).
3. A hyper-local 4-line **"DID YOU KNOW?"** agricultural fun fact tailored to their city or state (max ~30 characters per line so it fits cleanly inside the cover box).

### Step 2 — Ask What They Love & Dislike (Include / Exclude)
Next, show a quick preview of a couple peak months for their city and ask:
> **"Are there any fruits or vegetables you definitely want INCLUDED on your wheel, or any you dislike / are allergic to and want EXCLUDED?"**

- **Exclude list:** Remove every disliked/allergic item from all 12 months and backfill with the next-best local in-season produce so every month keeps a complete **10-item `4 · 3 · 2 · 1` pyramid**.
- **Include list:** Check [`assets/nano-produce/`](./assets/nano-produce) first—**115 fruits & vegetables** are already illustrated and ready to use!
- **Missing local produce?** If the user asks for something not in the 115 bundled sprites (e.g., *Pawpaw*, *Ramps*, *Hatch Chile*, *Fiddlehead Fern*, *Marionberry*), generate it using the **Nano Banana 3 Produce Prompt** in Part 2 below (keep custom generations to ~1–3 items unless they ask for more), isolate onto a transparent PNG, and save into `assets/nano-produce/`.

### Step 3 — Ask for Cover Color & Optional Custom State Map
Next, ask:
> **"What cover cardstock color would you like? You can pick one of our 5 matte classics—Olive Forest (`#435E35`), Terracotta (`#8E4433`), Coastal Navy (`#263B4D`), Fig Plum (`#563440`), or Charcoal (`#232321`)—or give me any hex color. Want me to also generate a hand-drawn Nano Banana 3 linocut map of your state with a pin on your city?"**

- Apply their chosen cover color to both the top cover disc and the base wheel's hairline dividers & month labels.
- If they want a custom **Nano Banana 3 linocut state map** (like `assets/nano-produce/california_map_nano.png`), generate it using the **Nano Banana 3 State Map Prompt** in Part 2 below, remove the background to transparent cream linework (`#F9F7EB`), and wire it into `volvelle-engine.js`.

### Step 4 — Build, Preview & Export Their 1:1 Printable PDF
1. Update the default config in `app.js` (and `data/produce-data.js` if new sprites or a custom map were added).
2. Export their **3-page 1:1 `8.5" × 11"` US Letter PDF** using the instructions in Part 4 below.
3. Share the clickable PDF link + a quick summary of their wheel and the 3-step cutting & `3/16"` brass eyelet assembly guide!

---

## Part 2: Nano Banana 3 (Gemini Image) Prompts

### A. Single Produce Illustration (Matches All 115 Bundled Sprites)
Use this exact prompt in **Nano Banana 3** whenever generating a new fruit or vegetable so it blends seamlessly with the 115 existing illustrations in `assets/nano-produce/`:

```text
Side-profile botanical risograph and speckled gouache illustration of a single fresh [PRODUCE NAME], centered upright, warm matte botanical print ink texture, soft natural shading, clean crisp silhouette, isolated on a pure flat solid white (#FFFFFF) background, no cast shadow, no border, no text, no labels, editorial farmers-market almanac illustration style.
```

**Background Removal (Mandatory):**
Never place a white box behind a sprite on the cream (`#F9F7EB`) wheel! Isolate the illustration onto a **100% transparent `256 × 256` PNG** (via Nano Banana 3 object isolation / semantic segmentation layer, or via `ffmpeg` / Python `colorkey` flood-fill from the white corners):

```bash
# Quick transparent PNG cleanup from pure white background using ffmpeg
ffmpeg -y -i raw_produce.png -vf "colorkey=0xFFFFFF:0.12:0.06,scale=256:256:force_original_aspect_ratio=decrease,pad=256:256:(ow-iw)/2:(oh-ih)/2:color=0x00000000" assets/nano-produce/custom_produce.png
```

### B. 3×3 Batch Produce Sheet Prompt (For Generating 9 Items at Once)
```text
A clean 3x3 grid of 9 distinct side-profile botanical risograph and speckled gouache produce illustrations on a pure flat solid white (#FFFFFF) background with generous whitespace between each item: [ITEM 1], [ITEM 2], [ITEM 3], [ITEM 4], [ITEM 5], [ITEM 6], [ITEM 7], [ITEM 8], [ITEM 9]. Matching warm matte print ink texture, soft natural shading, no borders, no grid lines, no shadows, no text, no labels.
```

### C. Custom U.S. State Linocut Cover Map (With City Pin)
Matches `assets/nano-produce/california_map_nano.png` on the cover plate:

```text
Minimalist hand-inked linocut map outline of the U.S. state of [STATE NAME], drawn in crisp thin warm cream (#F9F7EB) monochrome linework on a flat solid [COVER HEX, e.g. #435E35] background. Include a tiny bullseye pin dot marking [CITY NAME] and 2–3 tiny delicate line-drawn local agricultural crop icons inside the state border ([LOCAL CROP 1], [LOCAL CROP 2]). No text, no state name label, no gradients, no drop shadow, clean vector-like botanical almanac engraving style.
```

*(For coastal states, you can also ask for 3–4 tiny delicate curved ocean wave lines tucked along the coastline.)*

**Isolating the Map onto Transparent PNG:**
Key out the solid cover hex background so only the warm `#F9F7EB` cream linework remains transparent over any cover color, save to `assets/nano-produce/[state_code]_map_nano.png`, and reference it in `volvelle-engine.js` inside `renderCoverDiscGroup()`.

---

## Part 3: Cover Colors, Typography & Polar Geometry Rules

| Element | Spec |
| :--- | :--- |
| **Base Wheel Paper** | Warm cream cardstock `#F9F7EB` (`R = 248` SVG units → `Ø 8.40"` printed) |
| **Top Cover Plate** | Die-cut 11/12 disc (`R = 235` SVG units → `Ø 7.95"` printed) with a `30°` viewing window at 12 o'clock |
| **Curated Cover Palettes** | Olive Forest `#435E35` · Terracotta `#8E4433` · Coastal Navy `#263B4D` · Fig Plum `#563440` · Charcoal Ink `#232321` |
| **4·3·2·1 Pyramid Layout** | 10 transparent sprites per 30° monthly wedge: Row 1 (4 outer), Row 2 (3 upper-mid), Row 3 (2 lower-mid), Row 4 (1 apex) |
| **Radial Alignment Rule** | All sprites and captions sit at `0°` local rotation inside `<g transform="rotate(midA)">` so they stay parallel to the curved outer month label |
| **Typography** | Custom vectorized `In Season` wordmark + `JetBrains Mono` for curved month rim labels, subtitle & `DID YOU KNOW?` box + `EB Garamond` for produce micro-labels |

---

## Part 4: Generating the 1:1 Printable PDF (`8.5" × 11"` US Letter)

The project includes a built-in `@media print` 3-page `8.5" × 11"` US Letter stylesheet:
- **Page 1:** Assembly Guide + Your City/State's Custom 12-Month Harvest Index
- **Page 2:** Bottom 12-Month Harvest Wheel (`Ø 8.40"`, center punch crosshair)
- **Page 3:** Top Die-Cut Cover Plate (`Ø 7.95"`, magenta cutline, `30°` window hatch, `3/16"` center eyelet mark)

### Method A — From the Browser (Easiest)
1. Open `index.html` in Chrome, Safari, or Edge.
2. Click **Print / Save as 1:1 PDF (8.5" × 11") →**.
3. Choose **Save as PDF**, paper size **US Letter (8.5" × 11")**, Margins **None**, Scale **100% / Actual Size**, and check **Background graphics**.

### Method B — Instant CLI Export via Headless Chrome (For Agents)
Run this from the repo root to export a crisp 3-page 1:1 PDF automatically:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-sandbox \
  --no-pdf-header-footer --virtual-time-budget=4000 \
  --print-to-pdf="./In-Season-Custom-Volvelle-Print.pdf" \
  "file://$(pwd)/index.html"
```

---

## Part 5: Physical Cardstock Printing & Assembly

1. **Print** Pages 2 & 3 at **100% / Actual Size** on **65–110 lb matte cover cardstock** (`176–200 gsm`).
2. **Cut** both outer circles cleanly with sharp scissors.
3. **Cut the 30° Window** on Page 3 (the colored cover plate) using a craft knife and metal ruler along the magenta hatched wedge.
4. **Punch & Fasten:** Punch a `3/16"` hole through the center mark on both discs, stack the Cover Plate over the Base Wheel (optionally slip a tiny `1/2"` cardstock washer between them for silky spinning), and set a **`3/16"` brushed brass eyelet** or paper brad.
