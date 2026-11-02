/**
 * Professional Industrial Product Photography Enhancement Pipeline
 * Electrical Control Panels (7 Categories)
 *
 * Strictly preserves physical authenticity of every electrical component,
 * switch, meter, handle, label, and enclosure geometry while elevating
 * lighting, sharpness, background separation, and ground contact shadows
 * to DSLR studio product catalog standards.
 */

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Output directory structure
const BASE_OUT = 'IMG_PROFESSIONAL';
const CATEGORIES = {
  SS: path.join(BASE_OUT, 'SS_Panel'),
  AMF: path.join(BASE_OUT, 'AMF_Panel'),
  APFC: path.join(BASE_OUT, 'APFC_Panel'),
  LV: path.join(BASE_OUT, 'LV_Panel'),
  MCC: path.join(BASE_OUT, 'MCC_Panel'),
  PCC: path.join(BASE_OUT, 'PCC_Panel'),
  VFD: path.join(BASE_OUT, 'VFD_Panel'),
};

for (const dir of Object.values(CATEGORIES)) {
  fs.mkdirSync(dir, { recursive: true });
}

/**
 * Generates a photorealistic industrial cyclorama studio background.
 * Seamless soft gradient: upper wall #f4f5f8 -> horizon #e6e9ee -> floor #d8dce2
 */
function createStudioCanvas(width, height, horizonY = Math.round(height * 0.72)) {
  const buf = Buffer.alloc(width * height * 4);
  const topR = 247, topG = 249, topB = 252;       // Studio upper wall
  const horizR = 230, horizG = 234, horizB = 239; // Horizon / cove line
  const floorR = 216, floorG = 221, floorB = 228; // Industrial studio floor
  const frontR = 232, frontG = 236, frontB = 241; // Light reflected near foreground

  for (let y = 0; y < height; y++) {
    let r, g, b;
    if (y < horizonY) {
      // Wall gradient with subtle overhead studio softbox vignette
      const t = Math.pow(y / horizonY, 1.3);
      r = Math.round(topR - (topR - horizR) * t);
      g = Math.round(topG - (topG - horizG) * t);
      b = Math.round(topB - (topB - horizB) * t);
    } else {
      // Floor gradient
      const t = (y - horizonY) / (height - horizonY);
      if (t < 0.35) {
        const ft = t / 0.35;
        r = Math.round(horizR - (horizR - floorR) * ft);
        g = Math.round(horizG - (horizG - floorG) * ft);
        b = Math.round(horizB - (horizB - floorB) * ft);
      } else {
        const ft = (t - 0.35) / 0.65;
        r = Math.round(floorR + (frontR - floorR) * ft);
        g = Math.round(floorG + (frontG - floorG) * ft);
        b = Math.round(floorB + (frontB - floorB) * ft);
      }
    }

    const rowStart = y * width * 4;
    for (let x = 0; x < width; x++) {
      // Gentle horizontal spotlight roll-off toward canvas sides
      const dx = (x - width / 2) / (width / 2);
      const vign = 1.0 - 0.028 * Math.pow(dx, 2);

      const idx = rowStart + x * 4;
      buf[idx] = Math.max(0, Math.min(255, Math.round(r * vign)));
      buf[idx + 1] = Math.max(0, Math.min(255, Math.round(g * vign)));
      buf[idx + 2] = Math.max(0, Math.min(255, Math.round(b * vign)));
      buf[idx + 3] = 255;
    }
  }

  return buf;
}

/**
 * Creates a ground contact shadow that follows a piecewise base plinth profile:
 * baseProfile = [ { x, y } ] across the bottom edge of the panel.
 */
function createProfileContactShadow(canvasW, canvasH, baseProfile, options = {}) {
  const buf = Buffer.alloc(canvasW * canvasH * 4, 0);
  const {
    aoHeight = 14,
    aoOpacity = 0.65,
    diffuseHeight = 45,
    diffuseOpacity = 0.28,
    blurPad = 15
  } = options;

  if (!baseProfile || baseProfile.length < 2) return buf;

  const minX = Math.max(0, Math.min(...baseProfile.map(p => p.x)) - blurPad);
  const maxX = Math.min(canvasW - 1, Math.max(...baseProfile.map(p => p.x)) + blurPad);

  // Helper to interpolate baseY at any given x
  function getBaseY(x) {
    if (x <= baseProfile[0].x) return baseProfile[0].y;
    if (x >= baseProfile[baseProfile.length - 1].x) return baseProfile[baseProfile.length - 1].y;
    for (let i = 0; i < baseProfile.length - 1; i++) {
      const p1 = baseProfile[i];
      const p2 = baseProfile[i + 1];
      if (x >= p1.x && x <= p2.x) {
        const t = (x - p1.x) / (p2.x - p1.x);
        return p1.y + (p2.y - p1.y) * t;
      }
    }
    return baseProfile[0].y;
  }

  const span = maxX - minX;

  for (let x = minX; x <= maxX; x++) {
    const baseY = getBaseY(x);
    const edgeDist = Math.min(x - minX, maxX - x) / blurPad;
    const horizFalloff = Math.min(1.0, Math.max(0, edgeDist));

    // 1. Ambient occlusion immediately below plinth
    for (let dy = -2; dy <= aoHeight; dy++) {
      const y = Math.round(baseY + dy);
      if (y < 0 || y >= canvasH) continue;
      const vertFalloff = Math.max(0, 1 - Math.pow(Math.max(0, dy) / (aoHeight + 0.1), 1.4));
      const alpha = Math.min(255, Math.round(255 * aoOpacity * vertFalloff * horizFalloff));
      const idx = (y * canvasW + x) * 4;
      buf[idx] = 20;
      buf[idx + 1] = 24;
      buf[idx + 2] = 28;
      buf[idx + 3] = Math.max(buf[idx + 3], alpha);
    }

    // 2. Soft diffused floor shadow
    for (let dy = 0; dy <= diffuseHeight; dy++) {
      const y = Math.round(baseY + dy);
      if (y < 0 || y >= canvasH) continue;
      const vertFalloff = Math.max(0, 1 - Math.pow(dy / (diffuseHeight + 0.1), 1.2));
      const alpha = Math.min(255, Math.round(255 * diffuseOpacity * vertFalloff * horizFalloff));
      const idx = (y * canvasW + x) * 4;
      buf[idx] = 26;
      buf[idx + 1] = 30;
      buf[idx + 2] = 35;
      buf[idx + 3] = Math.max(buf[idx + 3], alpha);
    }
  }

  return buf;
}

/**
 * Standard horizontal contact shadow helper
 */
function createContactShadowLayer(canvasW, canvasH, panelX, panelY, panelW, panelH, options = {}) {
  const profile = [
    { x: panelX, y: panelY + panelH },
    { x: panelX + panelW, y: panelY + panelH }
  ];
  return createProfileContactShadow(canvasW, canvasH, profile, options);
}

// ============================================================================
// PANEL ENHANCEMENT HANDLERS
// ============================================================================

/**
 * Category 1: SS Panel (Stainless Steel / Custom Enclosure Panel)
 * File: ACC_PANEL.webp
 */
async function enhanceSSPanel() {
  console.log('Processing Category 1: SS Panel (ACC_PANEL.webp)...');
  const inputPath = path.join('IMG', 'ACC_PANEL.webp');
  const outDir = CATEGORIES.SS;

  const rawInput = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const inW = rawInput.info.width, inH = rawInput.info.height;
  const inData = rawInput.data;

  // Flood fill from borders to isolate authentic enclosure from white background
  const visited = new Uint8Array(inW * inH);
  const queue = [];

  function checkAndPush(x, y) {
    if (x < 0 || x >= inW || y < 0 || y >= inH) return;
    const idx = y * inW + x;
    if (visited[idx]) return;
    const sIdx = idx * 3;
    const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];
    const distFromWhite = Math.max(255 - r, 255 - g, 255 - b);
    if (distFromWhite <= 22) {
      visited[idx] = 1;
      queue.push(idx);
    }
  }

  for (let x = 0; x < inW; x++) { checkAndPush(x, 0); checkAndPush(x, inH - 1); }
  for (let y = 0; y < inH; y++) { checkAndPush(0, y); checkAndPush(w => inW - 1, y); }

  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    const cx = curr % inW;
    const cy = Math.floor(curr / inW);
    checkAndPush(cx + 1, cy);
    checkAndPush(cx - 1, cy);
    checkAndPush(cx, cy + 1);
    checkAndPush(cx, cy - 1);
  }

  // Find tight bounding box of panel (excluding bottom-right scan artifact)
  let minX = inW, maxX = 0, minY = inH, maxY = 0;
  for (let y = 0; y < inH; y++) {
    for (let x = 0; x < inW; x++) {
      if (x > 515 && y > 715) continue;
      if (!visited[y * inW + x]) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  // Build isolated RGBA buffer with clean edge
  const rgbaBuf = Buffer.alloc(cropW * cropH * 4);
  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const srcX = minX + x;
      const srcY = minY + y;
      const sIdx = (srcY * inW + srcX) * 3;
      const dIdx = (y * cropW + x) * 4;
      const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];

      rgbaBuf[dIdx] = r;
      rgbaBuf[dIdx+1] = g;
      rgbaBuf[dIdx+2] = b;

      if (visited[srcY * inW + srcX] || (srcX > 515 && srcY > 715)) {
        rgbaBuf[dIdx+3] = 0;
      } else {
        rgbaBuf[dIdx+3] = 255;
      }
    }
  }

  // Destination studio canvas: 2000 x 2000
  const canvasW = 2000, canvasH = 2000;
  const targetH = 1600;
  const targetW = Math.round(targetH * (cropW / cropH)); // ~ 1198px

  const enhancedPanel = await sharp(rgbaBuf, { raw: { width: cropW, height: cropH, channels: 4 } })
    .resize(targetW, targetH, { kernel: 'lanczos3' })
    .sharpen({ sigma: 1.3, m1: 1.5, m2: 2.2 }) // crisp switches, yellow triangles, screws
    .modulate({ brightness: 0.99, saturation: 1.08 })
    .png()
    .toBuffer();

  const panelX = Math.round((canvasW - targetW) / 2);
  const panelY = Math.round((canvasH - targetH) / 2) - 40;

  // Base profile following 3/4 perspective slope
  const scale = targetW / cropW;
  const baseProfile = [
    { x: panelX, y: panelY + Math.round((542 - minY) * scale) },
    { x: panelX + Math.round((480 - minX) * scale), y: panelY + Math.round((733 - minY) * scale) },
    { x: panelX + targetW, y: panelY + Math.round((655 - minY) * scale) }
  ];

  const studioBg = createStudioCanvas(canvasW, canvasH, panelY + targetH - 40);
  const shadowLayer = createProfileContactShadow(canvasW, canvasH, baseProfile, {
    aoHeight: 18,
    aoOpacity: 0.72,
    diffuseHeight: 55,
    diffuseOpacity: 0.30
  });

  await sharp(studioBg, { raw: { width: canvasW, height: canvasH, channels: 4 } })
    .composite([
      { input: shadowLayer, raw: { width: canvasW, height: canvasH, channels: 4 } },
      { input: enhancedPanel, left: panelX, top: panelY }
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, 'ACC_PANEL.png'));

  console.log('✓ SS Panel complete:', path.join(outDir, 'ACC_PANEL.png'));
}

/**
 * Category 2: AMF Panel (Automatic Mains Failure Panel)
 * File: AMF_PANEL.jpg
 */
async function enhanceAMFPanel() {
  console.log('Processing Category 2: AMF Panel (AMF_PANEL.jpg)...');
  const inputPath = path.join('IMG', 'AMF_PANEL.jpg');
  const outDir = CATEGORIES.AMF;

  const rawInput = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const inW = rawInput.info.width, inH = rawInput.info.height;
  const inData = rawInput.data;

  // Closed geometric envelope polygon for AMF panel
  const poly = [
    { x: 38, y: 38 },
    { x: 90, y: 18 },
    { x: 1113, y: 101 },
    { x: 1083, y: 558 },
    { x: 108, y: 775 },
    { x: 40, y: 672 }
  ];

  function isInsideAMF(x, y) {
    let ins = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i].x, yi = poly[i].y;
      const xj = poly[j].x, yj = poly[j].y;
      const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
      if (intersect) ins = !ins;
    }
    return ins;
  }

  // Flood fill from all 4 borders to remove solid grey studio background [166, 166, 166]
  // Using tight tolerance (diff <= 6) to guarantee ZERO breach into light-grey door paint
  const visited = new Uint8Array(inW * inH);
  const queue = [];

  function checkAndPush(x, y) {
    if (x < 0 || x >= inW || y < 0 || y >= inH) return;
    const idx = y * inW + x;
    if (visited[idx]) return;
    const sIdx = idx * 3;
    const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];
    const diff = Math.max(Math.abs(r - 166), Math.abs(g - 166), Math.abs(b - 166));
    if (diff <= 6) {
      visited[idx] = 1;
      queue.push(idx);
    }
  }

  for (let x = 0; x < inW; x++) { checkAndPush(x, 0); checkAndPush(x, inH - 1); }
  for (let y = 0; y < inH; y++) { checkAndPush(0, y); checkAndPush(inW - 1, y); }

  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    const cx = curr % inW;
    const cy = Math.floor(curr / inW);
    checkAndPush(cx + 1, cy);
    checkAndPush(cx - 1, cy);
    checkAndPush(cx, cy + 1);
    checkAndPush(cx, cy - 1);
  }

  let minX = inW, maxX = 0, minY = inH, maxY = 0;
  for (let y = 0; y < inH; y++) {
    for (let x = 0; x < inW; x++) {
      if (isInsideAMF(x, y) && !visited[y * inW + x]) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  const rgbaBuf = Buffer.alloc(cropW * cropH * 4);
  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const srcX = minX + x;
      const srcY = minY + y;
      const sIdx = (srcY * inW + srcX) * 3;
      const dIdx = (y * cropW + x) * 4;
      const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];

      rgbaBuf[dIdx] = r;
      rgbaBuf[dIdx+1] = g;
      rgbaBuf[dIdx+2] = b;

      // Clean separation: only authenticate true physical panel pixels
      if (isInsideAMF(srcX, srcY) && !visited[srcY * inW + srcX]) {
        rgbaBuf[dIdx+3] = 255;
      } else {
        rgbaBuf[dIdx+3] = 0;
      }
    }
  }

  // Destination studio canvas: 2400 x 1700
  const canvasW = 2400, canvasH = 1700;
  const targetW = 2050;
  const targetH = Math.round(targetW * (cropH / cropW)); // ~ 1442px

  const enhancedPanel = await sharp(rgbaBuf, { raw: { width: cropW, height: cropH, channels: 4 } })
    .resize(targetW, targetH, { kernel: 'lanczos3' })
    .sharpen({ sigma: 1.2, m1: 1.4, m2: 2.0 }) // crisp meters, ACB incomer, rotary switches
    .modulate({ brightness: 1.0, saturation: 1.10 })
    .png()
    .toBuffer();

  const panelX = Math.round((canvasW - targetW) / 2);
  const panelY = Math.round((canvasH - targetH) / 2) - 40;

  // Base profile following bottom plinth angle (left ~646 to front-corner ~772 to right-corner ~555)
  const scale = targetW / cropW;
  const baseProfile = [
    { x: panelX, y: panelY + Math.round((646 - minY) * scale) },
    { x: panelX + Math.round((108 - minX) * scale), y: panelY + Math.round((772 - minY) * scale) },
    { x: panelX + Math.round((1081 - minX) * scale), y: panelY + Math.round((555 - minY) * scale) }
  ];

  const studioBg = createStudioCanvas(canvasW, canvasH, panelY + targetH - 50);
  const shadowLayer = createProfileContactShadow(canvasW, canvasH, baseProfile, {
    aoHeight: 18,
    aoOpacity: 0.72,
    diffuseHeight: 60,
    diffuseOpacity: 0.32
  });

  await sharp(studioBg, { raw: { width: canvasW, height: canvasH, channels: 4 } })
    .composite([
      { input: shadowLayer, raw: { width: canvasW, height: canvasH, channels: 4 } },
      { input: enhancedPanel, left: panelX, top: panelY }
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, 'AMF_PANEL.png'));

  console.log('✓ AMF Panel complete:', path.join(outDir, 'AMF_PANEL.png'));
}

/**
 * Category 3: APFC Panel (Automatic Power Factor Correction Panel)
 * File: APFC_PANEL.webp
 */
async function enhanceAPFCPanel() {
  console.log('Processing Category 3: APFC Panel (APFC_PANEL.webp)...');
  const inputPath = path.join('IMG', 'APFC_PANEL.webp');
  const outDir = CATEGORIES.APFC;

  const rawInput = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const inW = rawInput.info.width, inH = rawInput.info.height;
  const inData = rawInput.data;

  // Exact physical panel boundaries in APFC_PANEL.webp:
  // Left: x = 237
  // Right: x = 704
  // Top: y = 32 (fully preserving both upper ventilation hoods/canopies up to y = 34-36)
  // Bottom plinth: y = 372
  const cropLeft = 237;
  const cropRight = 704;
  const cropTop = 32;
  const cropBottom = 372;
  const cropW = cropRight - cropLeft + 1; // 468
  const cropH = cropBottom - cropTop + 1; // 341

  const rgbaBuf = Buffer.alloc(cropW * cropH * 4);
  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const srcX = cropLeft + x;
      const srcY = cropTop + y;
      const sIdx = (srcY * inW + srcX) * 3;
      const dIdx = (y * cropW + x) * 4;

      const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];
      rgbaBuf[dIdx] = r;
      rgbaBuf[dIdx+1] = g;
      rgbaBuf[dIdx+2] = b;

      // Identify brochure background outside the genuine panel
      let isBg = false;
      if (srcX < 368 && srcY < 51) isBg = true; // Above left compartment roof
      else if (srcX >= 368 && srcX <= 490 && srcY < 34) isBg = true; // Above canopy 1
      else if (srcX > 488 && srcX < 500 && srcY < 56 && (r > 225 || b > r + 3)) isBg = true; // Gap between canopies
      else if (srcX >= 500 && srcX <= 680 && srcY < 36) isBg = true; // Above canopy 2
      else if (srcX > 680 && srcY < 58) isBg = true; // Above right compartment roof
      else if (b > r + 15 && b > 160) isBg = true; // Blue brochure gradient
      else if (r > 246 && g > 246 && b > 246 && (srcY < 60 || srcX < 240 || srcX > 700)) isBg = true; // White background

      if (isBg) {
        rgbaBuf[dIdx+3] = 0;
      } else {
        rgbaBuf[dIdx+3] = 255;
      }
    }
  }

  // Destination studio canvas: 2400 x 1750 (accommodates tall exhaust canopies perfectly)
  const canvasW = 2400, canvasH = 1750;
  const targetW = 2000;
  const targetH = Math.round(targetW * (cropH / cropW)); // ~ 1457px

  const enhancedPanel = await sharp(rgbaBuf, { raw: { width: cropW, height: cropH, channels: 4 } })
    .resize(targetW, targetH, { kernel: 'lanczos3' })
    .sharpen({ sigma: 1.3, m1: 1.5, m2: 2.2 }) // enhance mimic diagram, capacitor bank indicators, 500 kVAr label
    .modulate({ brightness: 0.99, saturation: 1.12 })
    .png()
    .toBuffer();

  const panelX = Math.round((canvasW - targetW) / 2);
  const panelY = Math.round((canvasH - targetH) / 2) - 40;

  const studioBg = createStudioCanvas(canvasW, canvasH, panelY + targetH - 50);
  const shadowLayer = createContactShadowLayer(canvasW, canvasH, panelX, panelY, targetW, targetH, {
    aoHeight: 18,
    aoOpacity: 0.72,
    diffuseHeight: 55,
    diffuseOpacity: 0.30
  });

  await sharp(studioBg, { raw: { width: canvasW, height: canvasH, channels: 4 } })
    .composite([
      { input: shadowLayer, raw: { width: canvasW, height: canvasH, channels: 4 } },
      { input: enhancedPanel, left: panelX, top: panelY }
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, 'APFC_PANEL.png'));

  console.log('✓ APFC Panel complete:', path.join(outDir, 'APFC_PANEL.png'));
}

/**
 * Category 4: LV Panel (Low-Voltage Distribution Switchboard)
 * File: LV_PANEL.webp
 */
async function enhanceLVPanel() {
  console.log('Processing Category 4: LV Panel (LV_PANEL.webp)...');
  const inputPath = path.join('IMG', 'LV_PANEL.webp');
  const outDir = CATEGORIES.LV;

  const rawInput = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const inW = rawInput.info.width, inH = rawInput.info.height;
  const inData = rawInput.data;

  // Replace overhead warehouse framing with light-grey studio cyclorama gradient
  // Exact roofline piecewise function:
  // x in [0, 48]: roofY = 206
  // x in [48, 1135]: roofY = 202 - (202 - 75) * ((x - 48) / (1135 - 48))
  // x in [1135, inW-1]: roofY = 75 + (104 - 75) * ((x - 1135) / (inW - 1 - 1135))
  const rgbaBuf = Buffer.alloc(inW * inH * 4);

  for (let y = 0; y < inH; y++) {
    for (let x = 0; x < inW; x++) {
      const sIdx = (y * inW + x) * 3;
      const dIdx = (y * inW + x) * 4;
      const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];

      let roofY;
      if (x <= 48) {
        roofY = 206;
      } else if (x <= 1135) {
        roofY = Math.round(202 - (202 - 75) * ((x - 48) / (1135 - 48)));
      } else {
        roofY = Math.round(75 + (104 - 75) * ((x - 1135) / (inW - 1 - 1135)));
      }

      if (y < roofY - 2) {
        // Upper studio gradient
        const t = y / (roofY - 2);
        rgbaBuf[dIdx] = Math.round(247 - (247 - 232) * t);
        rgbaBuf[dIdx+1] = Math.round(249 - (249 - 235) * t);
        rgbaBuf[dIdx+2] = Math.round(251 - (251 - 238) * t);
        rgbaBuf[dIdx+3] = 255;
      } else if (y < roofY + 2) {
        // Seam blending
        const blend = (y - (roofY - 2)) / 4;
        const bgR = 232, bgG = 235, bgB = 238;
        rgbaBuf[dIdx] = Math.round(bgR * (1 - blend) + r * blend);
        rgbaBuf[dIdx+1] = Math.round(bgG * (1 - blend) + g * blend);
        rgbaBuf[dIdx+2] = Math.round(bgB * (1 - blend) + b * blend);
        rgbaBuf[dIdx+3] = 255;
      } else {
        // Physical LV switchboard and authentic epoxy floor reflection
        rgbaBuf[dIdx] = r;
        rgbaBuf[dIdx+1] = g;
        rgbaBuf[dIdx+2] = b;
        rgbaBuf[dIdx+3] = 255;
      }
    }
  }

  await sharp(rgbaBuf, { raw: { width: inW, height: inH, channels: 4 } })
    .resize(2400, 1600, { kernel: 'lanczos3' })
    .sharpen({ sigma: 1.2, m1: 1.4, m2: 2.0 }) // IRISS ports, breaker tags, cooling slots
    .modulate({ brightness: 1.01, saturation: 1.06 })
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, 'LV_PANEL.png'));

  console.log('✓ LV Panel complete:', path.join(outDir, 'LV_PANEL.png'));
}

/**
 * Category 5: MCC Panel (Motor Control Centre Panel)
 * File: MCC-Panel.png
 */
async function enhanceMCCPanel() {
  console.log('Processing Category 5: MCC Panel (MCC-Panel.png)...');
  const inputPath = path.join('IMG', 'MCC-Panel.png');
  const outDir = CATEGORIES.MCC;

  const rawInput = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const inW = rawInput.info.width, inH = rawInput.info.height;
  const inData = rawInput.data;

  // Flood fill from borders to isolate authentic MCC panel
  const visited = new Uint8Array(inW * inH);
  const queue = [];

  function checkAndPush(x, y) {
    if (x < 0 || x >= inW || y < 0 || y >= inH) return;
    const idx = y * inW + x;
    if (visited[idx]) return;
    const sIdx = idx * 3;
    const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];
    const distFromWhite = Math.max(255 - r, 255 - g, 255 - b);
    if (distFromWhite <= 20) {
      visited[idx] = 1;
      queue.push(idx);
    }
  }

  for (let x = 0; x < inW; x++) { checkAndPush(x, 0); checkAndPush(x, inH - 1); }
  for (let y = 0; y < inH; y++) { checkAndPush(0, y); checkAndPush(inW - 1, y); }

  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    const cx = curr % inW;
    const cy = Math.floor(curr / inW);
    checkAndPush(cx + 1, cy);
    checkAndPush(cx - 1, cy);
    checkAndPush(cx, cy + 1);
    checkAndPush(cx, cy - 1);
  }

  let minX = inW, maxX = 0, minY = inH, maxY = 0;
  for (let y = 0; y < inH; y++) {
    for (let x = 0; x < inW; x++) {
      if (!visited[y * inW + x]) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  const rgbaBuf = Buffer.alloc(cropW * cropH * 4);
  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const srcX = minX + x;
      const srcY = minY + y;
      const sIdx = (srcY * inW + srcX) * 3;
      const dIdx = (y * cropW + x) * 4;
      const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];

      rgbaBuf[dIdx] = r;
      rgbaBuf[dIdx+1] = g;
      rgbaBuf[dIdx+2] = b;

      if (visited[srcY * inW + srcX]) {
        rgbaBuf[dIdx+3] = 0;
      } else {
        rgbaBuf[dIdx+3] = 255;
      }
    }
  }

  // Destination studio canvas: 2400 x 1750
  const canvasW = 2400, canvasH = 1750;
  const targetW = 2000;
  const targetH = Math.round(targetW * (cropH / cropW)); // ~ 1355px

  const enhancedPanel = await sharp(rgbaBuf, { raw: { width: cropW, height: cropH, channels: 4 } })
    .resize(targetW, targetH, { kernel: 'lanczos3' })
    .sharpen({ sigma: 1.4, m1: 1.8, m2: 2.6 }) // starter labels 1F-5F, ammeters, pushbuttons
    .modulate({ brightness: 0.99, saturation: 1.14 })
    .png()
    .toBuffer();

  const panelX = Math.round((canvasW - targetW) / 2);
  const panelY = Math.round((canvasH - targetH) / 2) - 40;

  const studioBg = createStudioCanvas(canvasW, canvasH, panelY + targetH - 50);
  const shadowLayer = createContactShadowLayer(canvasW, canvasH, panelX, panelY, targetW, targetH, {
    aoHeight: 18,
    aoOpacity: 0.72,
    diffuseHeight: 55,
    diffuseOpacity: 0.30
  });

  await sharp(studioBg, { raw: { width: canvasW, height: canvasH, channels: 4 } })
    .composite([
      { input: shadowLayer, raw: { width: canvasW, height: canvasH, channels: 4 } },
      { input: enhancedPanel, left: panelX, top: panelY }
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, 'MCC-Panel.png'));

  console.log('✓ MCC Panel complete:', path.join(outDir, 'MCC-Panel.png'));
}

/**
 * Category 6: PCC Panel (Power Control Centre Panel)
 * File: PCC_PANEL.jpeg
 */
async function enhancePCCPanel() {
  console.log('Processing Category 6: PCC Panel (PCC_PANEL.jpeg)...');
  const inputPath = path.join('IMG', 'PCC_PANEL.jpeg');
  const outDir = CATEGORIES.PCC;

  const rawInput = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const inW = rawInput.info.width, inH = rawInput.info.height;
  const inData = rawInput.data;

  // Isolate genuine PCC switchboard:
  // - Left crop: x = 376 (removes stool and orange sheet)
  // - Right crop: x = 2025 (removes worker, workbench, and blue workshop wall)
  // - Top roofline: from y = 26 at x = 376 down to y = 268 at x = 2025
  const cropLeft = 376;
  const cropRight = 2025;
  const cropTop = 0;
  const cropBottom = inH - 1;
  const cropW = cropRight - cropLeft + 1; // 1650
  const cropH = cropBottom - cropTop + 1; // 1440

  const rgbaBuf = Buffer.alloc(cropW * cropH * 4);

  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const srcX = cropLeft + x;
      const srcY = cropTop + y;
      const sIdx = (srcY * inW + srcX) * 3;
      const dIdx = (y * cropW + x) * 4;

      const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];

      // Roofline perspective: from y = 26 at x = 0 to y = 268 at x = cropW - 1
      const roofY = Math.round(26 + (268 - 26) * (x / (cropW - 1)));

      if (srcY < roofY - 2) {
        // Seamless upper studio cyclorama gradient
        const t = srcY / (roofY - 2);
        rgbaBuf[dIdx] = Math.round(247 - (247 - 232) * t);
        rgbaBuf[dIdx+1] = Math.round(249 - (249 - 235) * t);
        rgbaBuf[dIdx+2] = Math.round(251 - (251 - 238) * t);
        rgbaBuf[dIdx+3] = 255;
      } else if (srcY < roofY + 2) {
        const blend = (srcY - (roofY - 2)) / 4;
        const bgR = 232, bgG = 235, bgB = 238;
        rgbaBuf[dIdx] = Math.round(bgR * (1 - blend) + r * blend);
        rgbaBuf[dIdx+1] = Math.round(bgG * (1 - blend) + g * blend);
        rgbaBuf[dIdx+2] = Math.round(bgB * (1 - blend) + b * blend);
        rgbaBuf[dIdx+3] = 255;
      } else {
        // Authentic physical PCC panel
        rgbaBuf[dIdx] = r;
        rgbaBuf[dIdx+1] = g;
        rgbaBuf[dIdx+2] = b;
        rgbaBuf[dIdx+3] = 255;
      }
    }
  }

  // Destination canvas: 2560 x 1600 (centered, clean DSLR presentation)
  const canvasW = 2560, canvasH = 1600;
  const targetH = 1480;
  const targetW = Math.round(targetH * (cropW / cropH)); // ~ 1696px

  const enhancedPanel = await sharp(rgbaBuf, { raw: { width: cropW, height: cropH, channels: 4 } })
    .resize(targetW, targetH, { kernel: 'lanczos3' })
    .sharpen({ sigma: 1.2, m1: 1.5, m2: 2.2 }) // Schneider/L&T displays, red mimic arrows, draw-out ACB racks
    .modulate({ brightness: 1.02, saturation: 1.10 })
    .png()
    .toBuffer();

  const panelX = Math.round((canvasW - targetW) / 2);
  const panelY = Math.round((canvasH - targetH) / 2) + 20;

  const studioBg = createStudioCanvas(canvasW, canvasH, Math.round(canvasH * 0.75));

  await sharp(studioBg, { raw: { width: canvasW, height: canvasH, channels: 4 } })
    .composite([
      { input: enhancedPanel, left: panelX, top: panelY }
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, 'PCC_PANEL.png'));

  console.log('✓ PCC Panel complete:', path.join(outDir, 'PCC_PANEL.png'));
}

/**
 * Category 7: VFD Panel (Variable Frequency Drive Panel)
 * File: VFD_panel.jpg
 */
async function enhanceVFDPanel() {
  console.log('Processing Category 7: VFD Panel (VFD_panel.jpg)...');
  const inputPath = path.join('IMG', 'VFD_panel.jpg');
  const outDir = CATEGORIES.VFD;

  const rawInput = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const inW = rawInput.info.width, inH = rawInput.info.height;
  const inData = rawInput.data;

  // Flood fill from borders to isolate authentic VFD cubicle
  const visited = new Uint8Array(inW * inH);
  const queue = [];

  function checkAndPush(x, y) {
    if (x < 0 || x >= inW || y < 0 || y >= inH) return;
    const idx = y * inW + x;
    if (visited[idx]) return;
    const sIdx = idx * 3;
    const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];
    const distFromWhite = Math.max(255 - r, 255 - g, 255 - b);
    if (distFromWhite <= 20) {
      visited[idx] = 1;
      queue.push(idx);
    }
  }

  for (let x = 0; x < inW; x++) { checkAndPush(x, 0); checkAndPush(x, inH - 1); }
  for (let y = 0; y < inH; y++) { checkAndPush(0, y); checkAndPush(inW - 1, y); }

  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    const cx = curr % inW;
    const cy = Math.floor(curr / inW);
    checkAndPush(cx + 1, cy);
    checkAndPush(cx - 1, cy);
    checkAndPush(cx, cy + 1);
    checkAndPush(cx, cy - 1);
  }

  let minX = inW, maxX = 0, minY = inH, maxY = 0;
  for (let y = 0; y < inH; y++) {
    for (let x = 0; x < inW; x++) {
      if (!visited[y * inW + x]) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  const rgbaBuf = Buffer.alloc(cropW * cropH * 4);
  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const srcX = minX + x;
      const srcY = minY + y;
      const sIdx = (srcY * inW + srcX) * 3;
      const dIdx = (y * cropW + x) * 4;
      const r = inData[sIdx], g = inData[sIdx+1], b = inData[sIdx+2];

      rgbaBuf[dIdx] = r;
      rgbaBuf[dIdx+1] = g;
      rgbaBuf[dIdx+2] = b;

      if (visited[srcY * inW + srcX]) {
        rgbaBuf[dIdx+3] = 0;
      } else {
        rgbaBuf[dIdx+3] = 255;
      }
    }
  }

  // Destination studio canvas: 1800 x 2000 (tall cubicle format)
  const canvasW = 1800, canvasH = 2000;
  const targetH = 1650;
  const targetW = Math.round(targetH * (cropW / cropH)); // ~ 840px

  const enhancedPanel = await sharp(rgbaBuf, { raw: { width: cropW, height: cropH, channels: 4 } })
    .resize(targetW, targetH, { kernel: 'lanczos3' })
    .sharpen({ sigma: 1.3, m1: 1.5, m2: 2.2 }) // exhaust hood mesh, glass window, e-stop, rotary switch
    .modulate({ brightness: 0.99, saturation: 1.12 })
    .png()
    .toBuffer();

  const panelX = Math.round((canvasW - targetW) / 2);
  const panelY = Math.round((canvasH - targetH) / 2) - 40;

  // Base profile hugging the bottom plinth
  const scale = targetW / cropW;
  const baseProfile = [
    { x: panelX + Math.round(20 * scale), y: panelY + Math.round((530 - minY) * scale) },
    { x: panelX + Math.round(100 * scale), y: panelY + Math.round((590 - minY) * scale) },
    { x: panelX + targetW - Math.round(10 * scale), y: panelY + Math.round((550 - minY) * scale) }
  ];

  const studioBg = createStudioCanvas(canvasW, canvasH, panelY + targetH - 50);
  const shadowLayer = createProfileContactShadow(canvasW, canvasH, baseProfile, {
    aoHeight: 18,
    aoOpacity: 0.72,
    diffuseHeight: 55,
    diffuseOpacity: 0.30
  });

  await sharp(studioBg, { raw: { width: canvasW, height: canvasH, channels: 4 } })
    .composite([
      { input: shadowLayer, raw: { width: canvasW, height: canvasH, channels: 4 } },
      { input: enhancedPanel, left: panelX, top: panelY }
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, 'VFD_panel.png'));

  console.log('✓ VFD Panel complete:', path.join(outDir, 'VFD_panel.png'));
}

// ============================================================================
// MAIN PIPELINE EXECUTION
// ============================================================================
async function main() {
  console.log('=== STARTING REFINED PROFESSIONAL INDUSTRIAL PRODUCT PHOTOGRAPHY ENHANCEMENT ===\n');
  await enhanceSSPanel();
  await enhanceAMFPanel();
  await enhanceAPFCPanel();
  await enhanceLVPanel();
  await enhanceMCCPanel();
  await enhancePCCPanel();
  await enhanceVFDPanel();
  console.log('\n=== ALL 7 PANEL CATEGORIES ENHANCED AND EXPORTED TO IMG_PROFESSIONAL ===');
}

main().catch(err => {
  console.error('Enhancement pipeline error:', err);
  process.exit(1);
});
