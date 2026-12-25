// Regenerates public/IMG/*.webp, public/og/*.jpg, the icons and site-image-manifest.mjs from the originals in IMG/.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const at = (...parts) => path.join(root, ...parts);

// Only the originals the site references. Format is detected from content, not from the extension.
const SOURCES = [
  "ACC_PANEL.png",
  "ARTICLE_AMF.jpg", "ARTICLE_APFC.jpg", "ARTICLE_PCC_LV.jpg", "ARTICLE_SMB_MONITORING.jpg", "ARTICLE_SOLAR_BOP.jpg", "ARTICLE_VFD.jpg",
  "CERT_ERDA_SHORT_CIRCUIT_3600A.png", "CERT_ERDA_TEMP_RISE_3600A.png", "CERT_ISO_9001_2015.png",
  "DCDB_PANEL.jpg", "LOGO.png", "LV_PANEL.png",
  "MACHINE_BENDING_1250MM.jpg", "MACHINE_BUSBAR_PROCESSING.png", "MACHINE_CNC_PUNCHING.png", "MACHINE_LASER_WELDING.png",
  "MACHINE_POWDER_COATING.jpg", "MACHINE_TESTING_800V.jpg",
  "PRODUCT_AMF_ATS_PANEL.jpg", "PRODUCT_AMF_NEW_PRIMARY.jpg", "PRODUCT_APFC_THYRISTOR_INNER.jpg", "PRODUCT_APFC_THYRISTOR_OUTER.jpg",
  "PRODUCT_BUS_DUCT_INSTALL.jpg", "PRODUCT_BUS_DUCT_MODULAR.jpg", "PRODUCT_DISTRIBUTION_PANEL.jpg", "PRODUCT_LT_DISTRIBUTION_BOX.jpg",
  "PRODUCT_MAIN_LT_INNER.jpg", "PRODUCT_MAIN_LT_OUTER.jpg", "PRODUCT_MCC_BAY_1.jpg", "PRODUCT_MCC_BAY_2.jpg", "PRODUCT_MINI_PILLAR.jpg",
  "PRODUCT_PCC_LINEUP_1.jpg", "PRODUCT_PCC_LINEUP_2.jpg", "PRODUCT_PCC_LINEUP_3.jpg", "PRODUCT_PDB_BOARD_1.jpg", "PRODUCT_PDB_BOARD_2.jpg",
  "PRODUCT_PLC_PANEL.jpg", "PRODUCT_SOLAR_POWER_PANEL.jpg", "PRODUCT_VFD_DISPLAY_WINDOW.jpg", "PRODUCT_VFD_INNER_DRIVES.jpg",
  "PRODUCT_VFD_OUTER.jpg", "SCB_PANEL.jpg", "VFD_panel.jpg"
];

// Public path -> source of its social card (first image of the product or article).
const OG_SOURCES = {
  "/products/solar-power-panel/": "PRODUCT_SOLAR_POWER_PANEL.jpg",
  "/products/automatic-mains-failure-panel/": "PRODUCT_AMF_NEW_PRIMARY.jpg",
  "/products/power-control-centre/": "PRODUCT_PCC_LINEUP_2.jpg",
  "/products/mcc-panels-manufacturer/": "PRODUCT_MCC_BAY_2.jpg",
  "/products/apfc-panel/": "PRODUCT_APFC_THYRISTOR_OUTER.jpg",
  "/products/distribution-panel/": "PRODUCT_DISTRIBUTION_PANEL.jpg",
  "/products/variable-frequency-drive-panels/": "PRODUCT_VFD_OUTER.jpg",
  "/products/distribution-box/": "ACC_PANEL.png",
  "/products/low-voltage-panel/": "LV_PANEL.png",
  "/products/main-lt-panel/": "PRODUCT_MAIN_LT_OUTER.jpg",
  "/products/bus-duct/": "PRODUCT_BUS_DUCT_INSTALL.jpg",
  "/products/lt-distribution-box/": "PRODUCT_LT_DISTRIBUTION_BOX.jpg",
  "/products/mini-pillar/": "PRODUCT_MINI_PILLAR.jpg",
  "/products/pdb-panel/": "PRODUCT_PDB_BOARD_2.jpg",
  "/products/plc-panel/": "PRODUCT_PLC_PANEL.jpg",
  "/electrical-panel/understanding-mcc-panels-types-functions-applications-benefits/": "PRODUCT_MCC_BAY_2.jpg",
  "/electrical-panel/how-to-choose-the-right-lt-panels-for-your-industrial-facility/": "LV_PANEL.png",
  "/electrical-panel/choosing-the-right-electrical-panels-for-solar-projects-what-every-epc-and-developer-should-know/": "SCB_PANEL.jpg",
  "/electrical-panel/7-common-mistakes-epcs-make-while-specifying-electrical-panels-for-solar-projects/": "DCDB_PANEL.jpg",
  "/electrical-panel/electrical-panel-manufacturer-in-india/": "PRODUCT_PCC_LINEUP_2.jpg",
  "/electrical-panel/how-apfc-panels-eliminate-power-factor-penalties/": "ARTICLE_APFC.jpg",
  "/electrical-panel/amf-panels-automatic-mains-failure-backup-power-explained/": "ARTICLE_AMF.jpg",
  "/electrical-panel/vfd-panels-hvac-pumping-systems-energy-savings/": "ARTICLE_VFD.jpg",
  "/electrical-panel/solar-dc-string-combiner-box-dcdb-solar-bop-protection/": "ARTICLE_SOLAR_BOP.jpg",
  "/electrical-panel/pcc-lv-panels-industrial-power-distribution-backbone/": "ARTICLE_PCC_LV.jpg",
  "/electrical-panel/solar-string-monitoring-smb-real-time-telemetry-performance-ratio/": "ARTICLE_SMB_MONITORING.jpg"
};
const OG_DEFAULT = "PRODUCT_PCC_LINEUP_2.jpg";

const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };

async function webp(file) {
  const base = path.parse(file).name;
  const isCert = base.startsWith("CERT_");
  const input = at("IMG", file);
  const render = (width, name) => sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: isCert ? 90 : 80 })
    .toFile(at("public", "IMG", name));
  const { width, height } = await render(isCert ? 2000 : 1600, `${base}.webp`);
  const variants = [480, 800].filter((size) => size < width);
  await Promise.all(variants.map((size) => render(size, `${base}-${size}.webp`)));
  return [`/IMG/${base}.webp`, { width, height, variants }];
}

// The whole image on a plain white 1200x630 card, so equipment is never cropped.
function card(file, name) {
  return sharp(at("IMG", file))
    .rotate()
    .resize({ width: 1200, height: 630, fit: "contain", background: WHITE })
    .flatten({ background: WHITE })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(at("public", "og", `${name}.jpg`));
}

function icon(size, { inset = 0, background = CLEAR } = {}) {
  const inner = size - inset * 2;
  return sharp(at("IMG", "LOGO.png"))
    .resize({ width: inner, height: inner, fit: "contain", background })
    .flatten(background === CLEAR ? false : { background })
    .extend({ top: inset, bottom: inset, left: inset, right: inset, background })
    .png({ compressionLevel: 9, palette: true });
}

await Promise.all([at("public", "IMG"), at("public", "og")].map((dir) => fs.mkdir(dir, { recursive: true })));

const images = Object.fromEntries(await Promise.all(SOURCES.map(webp)));
const ogImages = Object.fromEntries(Object.keys(OG_SOURCES).map((page) => [page, `/og/${page.split("/").at(-2)}.jpg`]));

await Promise.all([
  ...Object.entries(OG_SOURCES).map(([page, file]) => card(file, page.split("/").at(-2))),
  card(OG_DEFAULT, "default"),
  icon(32).toFile(at("public", "icon-32.png")),
  icon(192).toFile(at("public", "icon-192.png")),
  icon(180, { inset: 12, background: WHITE }).toFile(at("public", "apple-touch-icon.png"))
]);

const favicon = (await icon(64).toBuffer()).toString("base64");
await fs.writeFile(at("public", "favicon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><image width="64" height="64" href="data:image/png;base64,${favicon}"/></svg>\n`);

await fs.writeFile(at("site-image-manifest.mjs"),
  `// Generated by scripts/optimize-images.mjs. Do not edit.\nexport const images = ${JSON.stringify(images, null, 2)};\n\nexport const ogImages = ${JSON.stringify(ogImages, null, 2)};\n`);

console.log(`${SOURCES.length} images, ${Object.keys(ogImages).length + 1} social cards, 4 icons`);
