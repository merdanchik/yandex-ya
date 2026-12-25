/**
 * DotMatrix - Dot Matrix Icon Web Component
 * A fun side project for rendering pixel art icons
 * 
 * @version 0.0.1
 * @license MIT
 */
// From github.com/emreglnk/dot-matrix (MIT). V3: preserve common origin
// between color layers and use antialiasing at any display size.
export class DotMatrix extends HTMLElement {
  static cache = new Map();
  static OBSERVED_ATTRS = ['d', 'color', 'size'];
  static VERSION = '0.0.1';
  static PIXEL_SIZE = 6;
  static GAP = 2;

  static GRID = {
    SMALL: 8,
    MEDIUM: 16,
    LARGE: 24,
    XLARGE: 32
  };

  static SHAPE = {
    SQUARE: 0,
    CIRCLE: 1,
    DIAMOND: 2
  };

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._rendered = false;
  }

  static get observedAttributes() {
    return DotMatrix.OBSERVED_ATTRS;
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    this.shadowRoot.innerHTML = '';
    this._rendered = false;
  }

  static clearCache() {
    DotMatrix.cache.clear();
  }

  static removeFromCache(key) {
    DotMatrix.cache.delete(key);
  }

  static getCacheSize() {
    return DotMatrix.cache.size;
  }

  static getCacheKeys() {
    return Array.from(DotMatrix.cache.keys());
  }

  setOptions({ d, color, size }) {
    if (d !== undefined) this.setAttribute('d', d);
    if (color !== undefined) this.setAttribute('color', color);
    if (size !== undefined) this.setAttribute('size', size);
  }

  getIconData() {
    const d = this.getAttribute('d');
    if (!d) return null;
    try {
      return decodeIcon(d);
    } catch {
      return null;
    }
  }

  render() {
    const data = this.getAttribute('d');
    const color = this.getAttribute('color') || 'currentColor';
    const size = this.getAttribute('size') || '24px';

    if (!data) {
      this.shadowRoot.innerHTML = '';
      this._rendered = false;
      return;
    }

    const cacheKey = `${data}_${color}`;

    if (DotMatrix.cache.has(cacheKey)) {
      this.updateShadow(DotMatrix.cache.get(cacheKey), size);
      this._rendered = true;
      return;
    }

    try {
      const canvas = this.generateCanvas(data, color);
      DotMatrix.cache.set(cacheKey, canvas);
      this.updateShadow(canvas, size);
      this._rendered = true;
    } catch (e) {
      console.error('DotMatrix Render Error:', e.message);
      this.renderError(size);
    }
  }

  renderError(displaySize) {
    this.shadowRoot.innerHTML = '';
    
    const style = document.createElement('style');
    style.textContent = `
      :host { display: inline-block; vertical-align: middle; line-height: 0; }
      .error { 
        width: ${displaySize}; 
        height: ${displaySize}; 
        background: repeating-linear-gradient(45deg, #ff000022, #ff000022 2px, transparent 2px, transparent 4px);
        border: 1px dashed #ff0000;
        box-sizing: border-box;
      }
    `;
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.title = 'Invalid icon data';
    
    this.shadowRoot.appendChild(style);
    this.shadowRoot.appendChild(errorDiv);
  }

  updateShadow(sourceCanvas, displaySize) {
    this.shadowRoot.innerHTML = '';
    
    const canvas = document.createElement('canvas');
    canvas.width = sourceCanvas.width;
    canvas.height = sourceCanvas.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(sourceCanvas, 0, 0);
    
    const style = document.createElement('style');
    style.textContent = `
      :host { display: inline-block; vertical-align: middle; line-height: 0; }
      canvas { 
        width: ${displaySize}; 
        height: ${displaySize}; 
        image-rendering: auto;
      }
    `;
    
    this.shadowRoot.appendChild(style);
    this.shadowRoot.appendChild(canvas);
  }

  generateCanvas(base64Data, color) {
    const binaryString = atob(base64Data);
    const pixelSize = DotMatrix.PIXEL_SIZE;
    const gap = DotMatrix.GAP;
    
    const header = binaryString.charCodeAt(0);
    const shape = header & 0x03;
    const gridSizeCode = (header >> 2) & 0x03;
    
    const gridSizes = [8, 16, 24, 32];
    const gridSize = gridSizes[gridSizeCode] || 16;
    
    const canvasSize = gridSize * pixelSize;
    const bitmap = binaryString.slice(1);

    // First pass: collect filled pixels and find bounding box
    const filledPixels = [];
    let minX = gridSize, maxX = -1, minY = gridSize, maxY = -1;
    
    for (let i = 0; i < gridSize * gridSize; i++) {
      const byteIndex = Math.floor(i / 8);
      const bitIndex = 7 - (i % 8);
      
      if (byteIndex >= bitmap.length) break;

      const byte = bitmap.charCodeAt(byteIndex);
      if ((byte >> bitIndex) & 1) {
        const gridX = i % gridSize;
        const gridY = Math.floor(i / gridSize);
        filledPixels.push({ x: gridX, y: gridY });
        
        if (gridX < minX) minX = gridX;
        if (gridX > maxX) maxX = gridX;
        if (gridY < minY) minY = gridY;
        if (gridY > maxY) maxY = gridY;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = canvasSize;
    canvas.height = canvasSize;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = color;

    // Calculate centering offset
    let offsetX = 0, offsetY = 0;
    if (this.hasAttribute("center") && filledPixels.length > 0) {
      const contentWidth = maxX - minX + 1;
      const contentHeight = maxY - minY + 1;
      offsetX = ((gridSize - contentWidth) / 2 - minX) * pixelSize;
      offsetY = ((gridSize - contentHeight) / 2 - minY) * pixelSize;
    }

    // Second pass: draw with offset
    for (const p of filledPixels) {
      const x = p.x * pixelSize + offsetX;
      const y = p.y * pixelSize + offsetY;
      this.drawPixel(ctx, x, y, pixelSize, gap, shape);
    }
    
    return canvas;
  }

  drawPixel(ctx, x, y, pixelSize, gap, shape) {
    const actualSize = pixelSize - gap;
    const offset = gap / 2;
    
    if (shape === 1) {
      ctx.beginPath();
      const centerX = x + pixelSize / 2;
      const centerY = y + pixelSize / 2;
      const radius = actualSize / 2;
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === 2) {
      ctx.beginPath();
      const cx = x + pixelSize / 2;
      const cy = y + pixelSize / 2;
      const half = actualSize / 2;
      ctx.moveTo(cx, cy - half);
      ctx.lineTo(cx + half, cy);
      ctx.lineTo(cx, cy + half);
      ctx.lineTo(cx - half, cy);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillRect(x + offset, y + offset, actualSize, actualSize);
    }
  }
}

// Register Web Component
if (!customElements.get('dot-matrix')) {
  customElements.define('dot-matrix', DotMatrix);
}

// ============ ENCODING / DECODING FUNCTIONS ============

/**
 * Encode pixel array to Base64 matrix code
 * @param {Array<number>} pixels - Array of 0/1 values (64, 256, 576, or 1024 length)
 * @param {number} shapeType - 0: Square, 1: Circle, 2: Diamond
 * @param {number} gridSize - 8, 16, 24, or 32 (auto-detect if null)
 * @returns {string} Base64 encoded matrix code
 */
export function encodeIcon(pixels, shapeType = 0, gridSize = null) {
  const validSizes = { 64: 8, 256: 16, 576: 24, 1024: 32 };
  const detectedGrid = validSizes[pixels.length];
  
  if (gridSize === null) {
    gridSize = detectedGrid;
  }
  
  if (!gridSize || ![8, 16, 24, 32].includes(gridSize)) {
    throw new Error("Invalid grid size. Must be 8, 16, 24, or 32.");
  }
  
  const expectedPixels = gridSize * gridSize;
  if (pixels.length !== expectedPixels) {
    throw new Error(`Data must be ${gridSize}x${gridSize} (${expectedPixels} bits). Got: ${pixels.length}`);
  }
  
  if (shapeType < 0 || shapeType > 2) {
    throw new Error("Shape type must be 0, 1, or 2.");
  }

  const gridSizeCode = { 8: 0, 16: 1, 24: 2, 32: 3 }[gridSize];
  const headerByte = (shapeType & 0x03) | ((gridSizeCode & 0x03) << 2);
  let binaryString = String.fromCharCode(headerByte);

  for (let i = 0; i < pixels.length; i += 8) {
    let byte = 0;
    for (let bit = 0; bit < 8; bit++) {
      if (pixels[i + bit] === 1) {
        byte |= (1 << (7 - bit));
      }
    }
    binaryString += String.fromCharCode(byte);
  }

  return btoa(binaryString);
}

/**
 * Decode Base64 matrix code to pixel data
 * @param {string} base64Data - Encoded matrix code
 * @returns {Object} { pixels, shapeType, gridSize, version }
 */
export function decodeIcon(base64Data) {
  if (!base64Data || typeof base64Data !== 'string') {
    throw new Error("Valid Base64 string required.");
  }

  let binaryString;
  try {
    binaryString = atob(base64Data);
  } catch {
    throw new Error("Invalid Base64 format.");
  }

  if (binaryString.length < 1) {
    throw new Error("Data too short, at least 1 byte header required.");
  }

  const header = binaryString.charCodeAt(0);
  const shapeType = header & 0x03;
  const gridSizeCode = (header >> 2) & 0x03;
  const version = (header >> 4) & 0x0F;

  const gridSizes = [8, 16, 24, 32];
  const gridSize = gridSizes[gridSizeCode] || 16;
  const totalPixels = gridSize * gridSize;

  const bitmap = binaryString.slice(1);
  const pixels = [];

  for (let byteIndex = 0; byteIndex < bitmap.length; byteIndex++) {
    const byte = bitmap.charCodeAt(byteIndex);
    for (let bitIndex = 7; bitIndex >= 0; bitIndex--) {
      pixels.push((byte >> bitIndex) & 1);
    }
  }

  while (pixels.length < totalPixels) {
    pixels.push(0);
  }
  pixels.length = totalPixels;

  return { pixels, shapeType, gridSize, version };
}

/**
 * Convert 2D grid to 1D pixel array
 * @param {Array<Array<number>>} grid - NxN 2D array
 * @returns {Array<number>} 1D array
 */
export function flattenGrid(grid) {
  if (!Array.isArray(grid) || grid.length === 0) {
    throw new Error("Valid 2D array required.");
  }
  
  const size = grid.length;
  if (![8, 16, 24, 32].includes(size)) {
    throw new Error("Grid size must be 8, 16, 24, or 32.");
  }
  
  const pixels = [];
  for (let row of grid) {
    if (!Array.isArray(row) || row.length !== size) {
      throw new Error(`Each row must contain ${size} elements.`);
    }
    pixels.push(...row.map(v => v ? 1 : 0));
  }
  return pixels;
}

/**
 * Convert 1D pixel array to 2D grid
 * @param {Array<number>} pixels - 1D array
 * @param {number} gridSize - Grid size (8, 16, 24, 32)
 * @returns {Array<Array<number>>} 2D array
 */
export function unflattenToGrid(pixels, gridSize = 16) {
  if (![8, 16, 24, 32].includes(gridSize)) {
    throw new Error("Grid size must be 8, 16, 24, or 32.");
  }
  
  const totalPixels = gridSize * gridSize;
  if (!Array.isArray(pixels) || pixels.length !== totalPixels) {
    throw new Error(`Pixels must contain ${totalPixels} elements.`);
  }
  
  const grid = [];
  for (let y = 0; y < gridSize; y++) {
    const row = [];
    for (let x = 0; x < gridSize; x++) {
      row.push(pixels[y * gridSize + x]);
    }
    grid.push(row);
  }
  return grid;
}

/**
 * Create icon from string pattern
 * @param {string} pattern - '#' or '.' characters, newline separated
 * @param {number} shapeType - 0: Square, 1: Circle, 2: Diamond
 * @param {number} gridSize - Grid size (auto-detect if null)
 * @param {boolean} autoCenter - Auto-center the pattern (default: true)
 * @returns {string} Base64 encoded matrix code
 */
export function createIconFromPattern(pattern, shapeType = 0, gridSize = null, autoCenter = true) {
  const lines = pattern.trim().split('\n').map(line => line.trim());
  
  if (gridSize === null) {
    const lineCount = lines.length;
    if (lineCount <= 8) gridSize = 8;
    else if (lineCount <= 16) gridSize = 16;
    else if (lineCount <= 24) gridSize = 24;
    else gridSize = 32;
  }
  
  // Parse the pattern to find filled pixels
  const sourcePixels = [];
  for (let y = 0; y < lines.length; y++) {
    const line = lines[y] || '';
    for (let x = 0; x < line.length; x++) {
      if (line[x] === '#') {
        sourcePixels.push({ x, y });
      }
    }
  }
  
  // Create empty grid
  const grid = [];
  for (let y = 0; y < gridSize; y++) {
    grid.push(new Array(gridSize).fill(0));
  }
  
  if (sourcePixels.length === 0) {
    return encodeIcon(flattenGrid(grid), shapeType, gridSize);
  }
  
  if (autoCenter) {
    // Find bounding box of the content
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    
    for (const p of sourcePixels) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    
    const contentWidth = maxX - minX + 1;
    const contentHeight = maxY - minY + 1;
    
    // Calculate offset to center
    const offsetX = Math.floor((gridSize - contentWidth) / 2) - minX;
    const offsetY = Math.floor((gridSize - contentHeight) / 2) - minY;
    
    // Place pixels with offset
    for (const p of sourcePixels) {
      const newX = p.x + offsetX;
      const newY = p.y + offsetY;
      if (newX >= 0 && newX < gridSize && newY >= 0 && newY < gridSize) {
        grid[newY][newX] = 1;
      }
    }
  } else {
    // No centering, just place as-is
    for (const p of sourcePixels) {
      if (p.x >= 0 && p.x < gridSize && p.y >= 0 && p.y < gridSize) {
        grid[p.y][p.x] = 1;
      }
    }
  }
  
  return encodeIcon(flattenGrid(grid), shapeType, gridSize);
}

/**
 * Convert pixel array to string pattern (for display/editing)
 * @param {Array<number>} pixels - 1D pixel array
 * @param {number} gridSize - Grid size
 * @returns {string} Pattern string with '#' and '.'
 */
export function pixelsToPattern(pixels, gridSize) {
  const grid = unflattenToGrid(pixels, gridSize);
  return grid.map(row => row.map(p => p ? '#' : '.').join('')).join('\n');
}

/**
 * Create empty icon
 * @param {number} shapeType - Shape type
 * @param {number} gridSize - Grid size
 * @returns {string} Base64 encoded matrix code
 */
export function createEmptyIcon(shapeType = 0, gridSize = 16) {
  const pixels = new Array(gridSize * gridSize).fill(0);
  return encodeIcon(pixels, shapeType, gridSize);
}

/**
 * Create filled icon
 * @param {number} shapeType - Shape type
 * @param {number} gridSize - Grid size
 * @returns {string} Base64 encoded matrix code
 */
export function createFilledIcon(shapeType = 0, gridSize = 16) {
  const pixels = new Array(gridSize * gridSize).fill(1);
  return encodeIcon(pixels, shapeType, gridSize);
}

// ============ IMAGE TO MATRIX CONVERSION ============

/**
 * Convert an image (File, Blob, or ImageData) to matrix code
 * @param {File|Blob|ImageData|HTMLImageElement|HTMLCanvasElement} source - Image source
 * @param {Object} options - Conversion options
 * @param {number} options.gridSize - Target grid size (8, 16, 24, 32)
 * @param {number} options.threshold - Brightness threshold 0-255 (default: 128)
 * @param {number} options.shapeType - Shape type (default: 1 = Circle)
 * @param {boolean} options.invert - Invert colors (default: false)
 * @returns {Promise<{code: string, pixels: Array<number>, pattern: string}>}
 */
export async function imageToMatrix(source, options = {}) {
  const {
    gridSize = 16,
    threshold = 128,
    shapeType = 1,
    invert = false
  } = options;

  if (![8, 16, 24, 32].includes(gridSize)) {
    throw new Error("Grid size must be 8, 16, 24, or 32.");
  }

  // Get ImageData from source
  const imageData = await getImageData(source, gridSize);
  const pixels = [];

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      const i = (y * gridSize + x) * 4;
      const r = imageData.data[i];
      const g = imageData.data[i + 1];
      const b = imageData.data[i + 2];
      const a = imageData.data[i + 3];
      
      // Calculate brightness (weighted average)
      const brightness = (r * 0.299 + g * 0.587 + b * 0.114) * (a / 255);
      
      let isOn = brightness < threshold;
      if (invert) isOn = !isOn;
      
      pixels.push(isOn ? 1 : 0);
    }
  }

  const code = encodeIcon(pixels, shapeType, gridSize);
  const pattern = pixelsToPattern(pixels, gridSize);

  return { code, pixels, pattern };
}

/**
 * Get ImageData from various sources
 * @private
 */
async function getImageData(source, gridSize) {
  const canvas = document.createElement('canvas');
  canvas.width = gridSize;
  canvas.height = gridSize;
  const ctx = canvas.getContext('2d');

  if (source instanceof ImageData) {
    // Resize if needed
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = source.width;
    tempCanvas.height = source.height;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.putImageData(source, 0, 0);
    ctx.drawImage(tempCanvas, 0, 0, gridSize, gridSize);
  } else if (source instanceof HTMLCanvasElement) {
    ctx.drawImage(source, 0, 0, gridSize, gridSize);
  } else if (source instanceof HTMLImageElement) {
    ctx.drawImage(source, 0, 0, gridSize, gridSize);
  } else if (source instanceof File || source instanceof Blob) {
    const img = await loadImage(source);
    ctx.drawImage(img, 0, 0, gridSize, gridSize);
  } else {
    throw new Error("Unsupported source type. Use File, Blob, ImageData, HTMLImageElement, or HTMLCanvasElement.");
  }

  return ctx.getImageData(0, 0, gridSize, gridSize);
}

/**
 * Load image from File or Blob
 * @private
 */
function loadImage(source) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(img.src);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(img.src);
      reject(new Error("Failed to load image."));
    };
    img.src = URL.createObjectURL(source);
  });
}

/**
 * Handle paste event and convert clipboard image to matrix
 * @param {ClipboardEvent} event - Paste event
 * @param {Object} options - Same as imageToMatrix options
 * @returns {Promise<{code: string, pixels: Array<number>, pattern: string}|null>}
 */
export async function handlePaste(event, options = {}) {
  const items = event.clipboardData?.items;
  if (!items) return null;

  for (const item of items) {
    if (item.type.startsWith('image/')) {
      const file = item.getAsFile();
      if (file) {
        return imageToMatrix(file, options);
      }
    }
  }
  return null;
}

// ============ PRESET ICONS ============

export const ICONS = {
  // 8x8 Mini Icons (odd-sized for perfect centering)
  check8: createIconFromPattern(`
......#
.....#.
....#..
#..#...
.##....
  `, 1, 8),
  
  close8: createIconFromPattern(`
#...#
.#.#.
..#..
.#.#.
#...#
  `, 1, 8),
  
  plus8: createIconFromPattern(`
..#..
..#..
#####
..#..
..#..
  `, 1, 8),
  
  minus8: createIconFromPattern(`
#####
  `, 1, 8),
  
  arrow8: createIconFromPattern(`
..#..
...#.
#####
...#.
..#..
  `, 1, 8),
  
  // 16x16 Icons (odd-sized patterns for perfect centering)
  fire: createIconFromPattern(`
...#...
..###..
..###..
.#####.
.#####.
.##.##.
##...##
##...##
.#...#.
..###..
  `, 1, 16),
  
  rocket: createIconFromPattern(`
...#...
..###..
..###..
.#####.
.#####.
#######
#.###.#
#.###.#
#..#..#
...#...
..#.#..
.#...#.
  `, 1, 16),
  
  star: createIconFromPattern(`
....#....
...###...
...###...
#########
.#######.
..#.#.#..
..#...#..
.#.....#.
  `, 1, 16),
  
  heart: createIconFromPattern(`
.##...##.
####.####
#########
#########
.#######.
..#####..
...###...
....#....
  `, 1, 16),
  
  home: createIconFromPattern(`
....#....
...###...
..#####..
.#######.
#########
#.......#
#..###..#
#..###..#
#..#.#..#
#########
  `, 1, 16),
  
  search: createIconFromPattern(`
.###.
#...#
#...#
#...#
.###.
...##
....##
  `, 1, 16),
  
  settings: createIconFromPattern(`
..#..
#.#.#
.###.
##.##
.###.
#.#.#
..#..
  `, 1, 16),
  
  user: createIconFromPattern(`
.###.
#####
#####
.###.

..#..
.###.
#####
#####
  `, 1, 16),
  
  folder: createIconFromPattern(`
####.
#####
#########
#########
#########
#########
#########
  `, 1, 16),
  
  file: createIconFromPattern(`
#####.
#...##
#....#
######
######
######
######
######
  `, 1, 16),

  // Arrows (7x7 for perfect centering in 8x8)
  arrowUp: createIconFromPattern(`
...#...
..###..
.#####.
...#...
...#...
...#...
...#...
  `, 1, 8),

  arrowDown: createIconFromPattern(`
...#...
...#...
...#...
...#...
.#####.
..###..
...#...
  `, 1, 8),

  arrowLeft: createIconFromPattern(`
...#...
..#....
.#.....
#######
.#.....
..#....
...#...
  `, 1, 8),

  arrowRight: createIconFromPattern(`
...#...
....#..
.....#.
#######
.....#.
....#..
...#...
  `, 1, 8),

  // Extra icons
  play: createIconFromPattern(`
#.....
##....
###...
####..
###...
##....
#.....
  `, 1, 16),

  pause: createIconFromPattern(`
##.##
##.##
##.##
##.##
##.##
##.##
##.##
  `, 1, 16),

  stop: createIconFromPattern(`
#######
#######
#######
#######
#######
#######
#######
  `, 1, 16),

  music: createIconFromPattern(`
...###
...###
...#..
...#..
...#..
.###..
#####.
#####.
.###..
  `, 1, 16),

  mail: createIconFromPattern(`
#########
##.....##
#.#...#.#
#..#.#..#
#...#...#
#.......#
#.......#
#########
  `, 1, 16),

  bell: createIconFromPattern(`
...#...
..###..
.#####.
.#####.
.#####.
#######
#######
.......
...#...
  `, 1, 16),

  lock: createIconFromPattern(`
..###..
.#...#.
.#...#.
#######
#######
###.###
###.###
#######
  `, 1, 16),

  eye: createIconFromPattern(`
..#####..
.#.....#.
#..###..#
#.#####.#
#..###..#
.#.....#.
..#####..
  `, 1, 16),

  trash: createIconFromPattern(`
..#####..
#########
.#.#.#.#.
.#.#.#.#.
.#.#.#.#.
.#.#.#.#.
.#.#.#.#.
..#####..
  `, 1, 16),

  edit: createIconFromPattern(`
......#
.....##
....#.#
...#..#
..#...#
.#....#
#######
  `, 1, 16),

  download: createIconFromPattern(`
...#...
...#...
...#...
.#####.
..###..
...#...

#######
  `, 1, 16),

  upload: createIconFromPattern(`
...#...
..###..
.#####.
...#...
...#...
...#...

#######
  `, 1, 16),

  ghost: createIconFromPattern(`
..#####..
.#######.
##.##.###
#########
#########
#########
#########
##.#.#.##
  `, 1, 16)
};

// Default export
export default DotMatrix;
