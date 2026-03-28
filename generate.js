#!/usr/bin/env node
'use strict';

const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// Edit these two values before running:
const URL         = 'https://example.com';
const DESCRIPTION = 'Visit our event website for schedule, speakers, and more.';

// Output file
const OUTPUT = path.join(__dirname, 'output', 'badge.html');

// ── QR size for ID cards ─────────────────────────────────────────────────────
// CR80 card = 85.6 × 54 mm. A 28mm QR fits cleanly in the card area.
// At 300 DPI that is ~330 px. We embed it as a base64 data URL so the HTML
// file is fully self-contained and prints without needing any external files.

async function main() {
  const dataUrl = await QRCode.toDataURL(URL, {
    width: 330,
    margin: 2,
    errorCorrectionLevel: 'H',  // High — survives minor print damage
    color: { dark: '#000000', light: '#ffffff' },
  });

  const html = buildHTML(dataUrl, URL, DESCRIPTION);

  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, html, 'utf8');

  console.log(`✓ Generated: ${OUTPUT}`);
  console.log(`  URL: ${URL}`);
  console.log(`  Open the file in a browser and print (paper: 85.6 × 54 mm / CR80).`);
}

function buildHTML(dataUrl, url, description) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>QR Badge</title>
  <style>
    /* Print size matches CR80 ID card: 85.6 × 54 mm */
    @page {
      size: 85.6mm 54mm;
      margin: 0;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      width: 85.6mm;
      height: 54mm;
      font-family: Arial, Helvetica, sans-serif;
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .card {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      gap: 4mm;
      padding: 4mm 5mm;
      border: 0.3mm solid #ccc;
    }

    .qr img {
      display: block;
      width: 28mm;
      height: 28mm;
    }

    .info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2mm;
    }

    .description {
      font-size: 7.5pt;
      color: #222;
      line-height: 1.4;
    }

    .url {
      font-size: 6pt;
      color: #666;
      word-break: break-all;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="qr">
      <img src="${dataUrl}" alt="QR Code">
    </div>
    <div class="info">
      <p class="description">${escapeHtml(description)}</p>
      <p class="url">${escapeHtml(url)}</p>
    </div>
  </div>
</body>
</html>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

main().catch(err => { console.error(err); process.exit(1); });
