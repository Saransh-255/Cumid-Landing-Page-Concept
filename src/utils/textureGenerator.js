import * as THREE from 'three';
import { PEN_05MM_STROKE_WIDTH } from '../constants/pen';

// Renders the 11 punched holes along the top edge of a notepad sheet
export function renderPunchedHoles(ctx, w, h) {
  const holeCount = 11;
  const marginX = w * 0.13;
  const availableWidth = w - marginX * 2;
  const spacing = availableWidth / (holeCount - 1);
  const holeY = h * 0.052;
  const holeRadiusX = 7;
  const holeRadiusY = 15;

  ctx.save();
  for (let i = 0; i < holeCount; i++) {
    const hx = marginX + i * spacing;

    ctx.fillStyle = '#1c1b22';
    ctx.beginPath();
    ctx.ellipse(hx, holeY, holeRadiusX, holeRadiusY, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(hx, holeY + 1, holeRadiusX, holeRadiusY, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

// Renders a clean white ruled notebook sheet with blue ruling and red margin
export function renderRuledNotebookSheet(ctx, width, height) {
  // Pure white paper base
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);

  // Top punched holes aligned with 11 wire rings
  renderPunchedHoles(ctx, width, height);

  // Micro-perforation tear line below holes
  ctx.strokeStyle = '#c8cdd4';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(50, 92);
  ctx.lineTo(width - 50, 92);
  ctx.stroke();
  ctx.setLineDash([]);

  // Top header margin line
  const headerY = 145;
  ctx.strokeStyle = '#5a7d9a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(50, headerY);
  ctx.lineTo(width - 50, headerY);
  ctx.stroke();

  // Vertical red margin line on left
  const marginX = 135;
  ctx.strokeStyle = '#e66b6b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(marginX, headerY);
  ctx.lineTo(marginX, height - 50);
  ctx.stroke();

  // Horizontal blue ruled lines
  const startY = headerY + 36;
  const endY = height - 55;
  const lineSpacing = 36;

  ctx.strokeStyle = '#6b8dae';
  ctx.lineWidth = 2.5;

  for (let y = startY; y <= endY; y += lineSpacing) {
    ctx.beginPath();
    ctx.moveTo(50, y);
    ctx.lineTo(width - 50, y);
    ctx.stroke();
  }
}

// Subtly adds fine paper grain noise
export function addPaperGrain(ctx, w, h) {
  const noiseCount = 3000;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
  for (let i = 0; i < noiseCount; i++) {
    ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
  }
}

// Load and prepare front cover texture with punched holes for top-spiral rings
export function createCoverTexture(coverImagePath, baseColor = '#8c70b0', width = 1024, height = 1024) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.Texture();

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, width, height);
  renderPunchedHoles(ctx, width, height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = coverImagePath;
  img.onload = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    renderPunchedHoles(ctx, width, height);
    addPaperGrain(ctx, width, height);
    texture.needsUpdate = true;
  };
  img.onerror = () => {
    console.warn(`Cover image failed to load: ${coverImagePath}. Using fallback base color.`);
  };

  return texture;
}

// Inside front cover with customized Ex Libris bookplate for each edition
export function createInsideCoverTexture(notepad, width = 1024, height = 1024) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.Texture();

  const bg = notepad.insideCoverColor || '#f4eef7';
  const accent = notepad.insideAccent || '#7a6099';
  const title = (notepad.name || 'CUMID NOTEBOOK').toUpperCase();

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  renderPunchedHoles(ctx, width, height);

  // Inverted so it reads right-side up when flipped back over the top
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(Math.PI);
  ctx.translate(-width / 2, -height / 2);

  const bx = width * 0.16;
  const by = height * 0.22;
  const bw = width * 0.68;
  const bh = height * 0.54;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(bx, by, bw, bh);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(bx, by, bw, bh);

  ctx.lineWidth = 1;
  ctx.strokeRect(bx + 8, by + 8, bw - 16, bh - 16);

  const corners = [
    [bx + 8, by + 8],
    [bx + bw - 8, by + 8],
    [bx + 8, by + bh - 8],
    [bx + bw - 8, by + bh - 8],
  ];
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = accent;
  ctx.font = '600 24px "Playfair Display", serif';
  ctx.fillText('EX LIBRIS', width / 2, by + 50);

  ctx.font = '500 12px "Space Grotesk", sans-serif';
  ctx.fillText('C U M I D   A T E L I E R', width / 2, by + 74);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 80, by + 88);
  ctx.lineTo(width / 2 + 80, by + 88);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#555555';

  const lineY1 = by + 130;
  ctx.fillText('BELONGS TO :', bx + 40, lineY1);
  ctx.strokeStyle = '#cccccc';
  ctx.beginPath();
  ctx.moveTo(bx + 140, lineY1);
  ctx.lineTo(bx + bw - 40, lineY1);
  ctx.stroke();

  const lineY2 = by + 175;
  ctx.fillText('PROJECT :', bx + 40, lineY2);
  ctx.beginPath();
  ctx.moveTo(bx + 115, lineY2);
  ctx.lineTo(bx + bw - 40, lineY2);
  ctx.stroke();

  const lineY3 = by + 220;
  ctx.fillText('DATE :', bx + 40, lineY3);
  ctx.beginPath();
  ctx.moveTo(bx + 90, lineY3);
  ctx.lineTo(bx + bw - 40, lineY3);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.font = '500 11px "Space Grotesk", sans-serif';
  ctx.fillStyle = accent;
  ctx.fillText(title, width / 2, by + bh - 40);

  ctx.font = '400 10px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#888888';
  ctx.fillText('160 PAGES • 140 GSM WHITE LINED NOTEBOOK PAPER', width / 2, by + bh - 22);

  ctx.restore();
  addPaperGrain(ctx, width, height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

// Interactive writable paper texture that supports real-time handwriting, drawing, and erasing
export function createWritablePaperTexture(width = 1024, height = 1024) {
  // 1. Base Canvas: Pre-rendered crisp ruled notebook page
  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = width;
  baseCanvas.height = height;
  const baseCtx = baseCanvas.getContext('2d');
  renderRuledNotebookSheet(baseCtx, width, height);

  // 2. Drawing Layer Canvas: Holds user's handwritten ink
  const drawingCanvas = document.createElement('canvas');
  drawingCanvas.width = width;
  drawingCanvas.height = height;
  const drawingCtx = drawingCanvas.getContext('2d');

  // 3. Combined Canvas: The composite texture uploaded to Three.js WebGL
  const combinedCanvas = document.createElement('canvas');
  combinedCanvas.width = width;
  combinedCanvas.height = height;
  const combinedCtx = combinedCanvas.getContext('2d');
  combinedCtx.drawImage(baseCanvas, 0, 0);

  const texture = new THREE.CanvasTexture(combinedCanvas);
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  let strokeCount = 0;

  function drawSegment(x1, y1, x2, y2, color = '#1a365d', width = PEN_05MM_STROKE_WIDTH) {
    strokeCount++;

    drawingCtx.strokeStyle = color;
    drawingCtx.lineWidth = width;
    drawingCtx.lineCap = 'round';
    drawingCtx.lineJoin = 'round';
    drawingCtx.beginPath();
    drawingCtx.moveTo(x1, y1);
    drawingCtx.lineTo(x2, y2);
    drawingCtx.stroke();

    combinedCtx.strokeStyle = color;
    combinedCtx.lineWidth = width;
    combinedCtx.lineCap = 'round';
    combinedCtx.lineJoin = 'round';
    combinedCtx.beginPath();
    combinedCtx.moveTo(x1, y1);
    combinedCtx.lineTo(x2, y2);
    combinedCtx.stroke();

    texture.needsUpdate = true;
  }

  function drawDot(x, y, color = '#1a365d', width = PEN_05MM_STROKE_WIDTH) {
    strokeCount++;

    drawingCtx.fillStyle = color;
    drawingCtx.beginPath();
    drawingCtx.arc(x, y, width / 2, 0, Math.PI * 2);
    drawingCtx.fill();

    combinedCtx.fillStyle = color;
    combinedCtx.beginPath();
    combinedCtx.arc(x, y, width / 2, 0, Math.PI * 2);
    combinedCtx.fill();

    texture.needsUpdate = true;
  }

  function eraseSegment(x1, y1, x2, y2, radius = 28) {
    drawingCtx.globalCompositeOperation = 'destination-out';
    drawingCtx.lineWidth = radius;
    drawingCtx.lineCap = 'round';
    drawingCtx.lineJoin = 'round';
    drawingCtx.beginPath();
    drawingCtx.moveTo(x1, y1);
    drawingCtx.lineTo(x2, y2);
    drawingCtx.stroke();
    drawingCtx.globalCompositeOperation = 'source-over';

    // Re-composite base + remaining drawing
    combinedCtx.clearRect(0, 0, width, height);
    combinedCtx.drawImage(baseCanvas, 0, 0);
    combinedCtx.drawImage(drawingCanvas, 0, 0);

    texture.needsUpdate = true;
  }

  function clear() {
    strokeCount = 0;
    drawingCtx.clearRect(0, 0, width, height);
    combinedCtx.clearRect(0, 0, width, height);
    combinedCtx.drawImage(baseCanvas, 0, 0);
    texture.needsUpdate = true;
  }

  function dispose() {
    texture.dispose();
    baseCanvas.width = 0;
    baseCanvas.height = 0;
    drawingCanvas.width = 0;
    drawingCanvas.height = 0;
    combinedCanvas.width = 0;
    combinedCanvas.height = 0;
  }

  return {
    texture,
    baseCanvas,
    drawingCanvas,
    combinedCanvas,
    drawSegment,
    drawDot,
    eraseSegment,
    clear,
    dispose,
    getStrokeCount: () => strokeCount,
    PEN_05MM_STROKE_WIDTH,
  };
}

// Side paper edge texture with fine sheet layer lines
export function createPaperEdgeTexture(width = 256, height = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = 'rgba(215, 215, 215, 0.45)';
  for (let y = 0; y < height; y += 2) {
    if (Math.random() > 0.4) {
      ctx.fillRect(0, y, width, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 4);
  texture.needsUpdate = true;
  return texture;
}

// Subtle surface tactile bump map
export function createBumpTexture(width = 256, height = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, width, height);

  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const val = 128 + (Math.random() - 0.5) * 28;
    data[i] = val;
    data[i + 1] = val;
    data[i + 2] = val;
  }
  ctx.putImageData(imgData, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  texture.needsUpdate = true;
  return texture;
}
