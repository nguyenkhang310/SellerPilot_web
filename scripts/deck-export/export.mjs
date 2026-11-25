// Export the pitch deck to PowerPoint and PDF from the running dev server.
//
//   pnpm deck:export            (dev server must be running, default http://localhost:3000)
//
// PowerPoint: one full-bleed image per slide (rendered with `?export&pptx`, devices facing
// front), the real demo clips laid over the device screens, and the speaker notes.
// PDF: the static `?export` render of every slide.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pptxgen from "pptxgenjs";
import { openBrowser, sleep } from "./cdp.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const BASE = process.env.DECK_URL || "http://localhost:3000";
const OUT_PPTX = path.join(ROOT, "public/downloads/SellerPilot-Slide-Thuyet-Trinh.pptx");
const OUT_PDF = path.join(ROOT, "public/downloads/SellerPilot-Slide-Thuyet-Trinh.pdf");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "deck-export-"));
const PPTX_SCALE = 1.25; // 2400×1350 slide images: sharp on a projector, light enough to ship
const pad = (n) => String(n).padStart(2, "0");

const browser = await openBrowser();

async function load(url, first) {
  await browser.send("Page.navigate", { url });
  await sleep(first ? 3000 : 1600);
  await browser.evaluate("document.fonts.ready.then(() => 1)");
}

// 1. PowerPoint captures + video rects + notes
const slides = [];
let deck;
for (let n = 1; ; n++) {
  await load(`${BASE}/?export&pptx#slides/${n}`, n === 1);
  if (n === 1) deck = await browser.evaluate("window.__deck");
  if (!deck || n > deck.length) break;
  const videos = await browser.evaluate(`[...document.querySelectorAll('.dk-slide img[data-video]')]
    .map((i) => { const r = i.getBoundingClientRect(); return { src: i.dataset.video, x: r.x, y: r.y, w: r.width, h: r.height }; })`);
  await browser.viewport(PPTX_SCALE);
  await sleep(400);
  const img = path.join(TMP, `pptx-${pad(n)}.jpg`);
  fs.writeFileSync(img, await browser.screenshot(84));
  await browser.viewport(1);
  slides.push({ n, img, videos, ...deck[n - 1] });
}

// 2. PDF captures
const pdfImages = [];
for (const { n } of slides) {
  await load(`${BASE}/?export#slides/${n}`, false);
  const img = path.join(TMP, `pdf-${pad(n)}.jpg`);
  fs.writeFileSync(img, await browser.screenshot(92));
  pdfImages.push(img);
}
browser.close();
if (browser.logs.length) console.warn("Console errors:\n" + [...new Set(browser.logs)].join("\n"));

// 3. Build the PowerPoint
const W = 13.333;
const inch = (px) => (px / 1920) * W;
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "SellerPilot - Slide thuyết trình";
pres.author = "Nhóm ShipCODE";
pres.company = "Trường ĐH Công nghệ Kỹ thuật TP.HCM";

for (const s of slides) {
  const slide = pres.addSlide();
  slide.background = { path: s.img };
  s.videos.forEach((v, i) => {
    // Poster = the slide's own pixels under the video, so nothing shifts before playback.
    const poster = path.join(TMP, `poster-${s.n}-${i}.png`);
    execFileSync("python3", [path.join(ROOT, "scripts/deck-export/crop.py"), s.img, poster, String(v.x), String(v.y), String(v.w), String(v.h)]);
    slide.addMedia({
      type: "video",
      path: path.join(ROOT, "public", v.src),
      cover: `data:image/png;base64,${fs.readFileSync(poster).toString("base64")}`,
      x: inch(v.x),
      y: inch(v.y),
      w: inch(v.w),
      h: inch(v.h),
    });
  });
  // Drop web-only instructions (keyboard shortcuts, clickable steps).
  const notes = s.notes
    .map((t) =>
      t
        .split(/(?<=\.)\s+/)
        .filter((x) => !/phím|Bấm vào|sáng lên theo video/.test(x))
        .join(" "),
    )
    .filter(Boolean);
  if (s.videos.length) notes.unshift("Bấm vào video trên slide để phát demo.");
  slide.addNotes([s.title, ...notes].join("\n"));
}
await pres.writeFile({ fileName: OUT_PPTX });
execFileSync("python3", [path.join(ROOT, "scripts/deck-export/fixnotes.py"), OUT_PPTX]);

// 4. Build the PDF
execFileSync("python3", [path.join(ROOT, "scripts/deck-export/pdf.py"), OUT_PDF, ...pdfImages]);

fs.rmSync(TMP, { recursive: true, force: true });
const mb = (f) => (fs.statSync(f).size / 1e6).toFixed(1) + " MB";
console.log(`${slides.length} slides\n${OUT_PPTX} ${mb(OUT_PPTX)}\n${OUT_PDF} ${mb(OUT_PDF)}`);
