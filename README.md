# QR Badge Generator

A lightweight Node.js utility that generates print-ready QR code badges sized for **CR80 ID cards** (85.6 × 54 mm — the standard credit card / event badge format).

The output is a fully self-contained HTML file: the QR code is embedded as a base64 data URL, so no external files or internet connection are needed at print time.

---

## Features

- Generates QR codes at 330 px (≈ 28 mm at 300 DPI) with **error correction level H** — resilient to minor print damage or scratches
- Output HTML is sized to the CR80 card spec with a `@page` CSS rule, so the browser prints at the correct dimensions without manual scaling
- QR image + description text laid out side-by-side using flexbox
- HTML-escapes all user-supplied values to prevent injection in the output file
- Zero dev dependencies — a single production dependency (`qrcode`)

---

## Requirements

- [Node.js](https://nodejs.org/) v14 or later
- npm (bundled with Node.js)

---

## Installation

```bash
git clone https://github.com/eduartluis/qr-badge-generator.git
cd qr-badge-generator
npm install
```

---

## Usage

### CLI script

1. Open `generate.js` and edit the two configuration constants near the top:

```js
const URL         = 'https://example.com';
const DESCRIPTION = 'Visit our event website for schedule, speakers, and more.';
```

2. Run the generator:

```bash
npm run generate
```

3. Open `output/badge.html` in any browser and print.
   Set the paper size to **85.6 × 54 mm** (or select *ID Card / CR80* if your printer driver offers it).

### Browser UI

Open `index.html` directly in a browser for a visual, no-install interface.
Fill in the URL and description fields, preview the badge live, and print from the browser.
This interface uses [QRCode.js](https://github.com/davidshimjs/qrcodejs) loaded from a CDN.

---

## Project Structure

```
qr-badge-generator/
├── generate.js        # CLI script — edit URL/DESCRIPTION, then run npm run generate
├── index.html         # Browser-based UI (no Node.js required)
├── output/
│   └── badge.html     # Generated badge (created after first run)
└── package.json
```

---

## Implementation Details

### `generate.js`

| Step | What happens |
|------|-------------|
| 1 | `QRCode.toDataURL()` renders the QR code as a PNG encoded in a base64 data URL |
| 2 | `buildHTML()` injects the data URL into an `<img>` tag and wraps it in a CR80-sized HTML template |
| 3 | `escapeHtml()` sanitizes the URL and description before embedding them in the HTML |
| 4 | The file is written to `output/badge.html` |

**QR code parameters:**

| Parameter | Value | Reason |
|-----------|-------|--------|
| `width` | 330 px | 28 mm at 300 DPI — fits cleanly on a CR80 card |
| `margin` | 2 modules | Quiet zone required by QR spec |
| `errorCorrectionLevel` | `H` (30 %) | Survives scratches, logos, or minor print defects |

**Card layout (CSS):**

```
┌─────────────────────────────────────┐  85.6 mm
│  ┌──────┐  Description text         │
│  │  QR  │  https://example.com      │
│  └──────┘                           │
└─────────────────────────────────────┘  54 mm
```

- Card body uses `display: flex` with `align-items: center`
- QR column is fixed at 28 × 28 mm; text column fills remaining space
- `@page { size: 85.6mm 54mm; margin: 0 }` ensures the browser prints at the exact card dimensions

---

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| [qrcode](https://github.com/soldair/node-qrcode) | ^1.5.4 | QR code generation (server-side, outputs data URL / PNG) |

---

## License

MIT
