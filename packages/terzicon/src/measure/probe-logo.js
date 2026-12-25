/** Runs inside an empty page. Shares of the colors in a picture that stands on gray. */
export async function probeColors(source) {
  const image = new Image();
  image.src = source;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, image.width, image.height);
  const shades = {};
  let total = 0;
  for (let i = 0; i < data.length; i += 4) {
    const color = [data[i], data[i + 1], data[i + 2]];
    if (color.every((value) => Math.abs(value - 0x9a) < 8)) continue;
    total++;
    const shade = (shades[color.map((value) => value >> 4)] ??= { count: 0, color });
    shade.count++;
  }
  return Object.values(shades)
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
    .map(({ count, color }) => ({
      share: +(count / total).toFixed(3),
      color: '#' + color.map((value) => value.toString(16).padStart(2, '0')).join(''),
    }));
}

// Runs inside an empty page. Reads a screenshot of the logo pixel by pixel: how thick its strokes
// are, how thick horizontals are compared to verticals, how round its corners are, and its colors.
// It must not use anything from outside the function.
export async function probeLogo(source) {
  const image = new Image();
  image.src = source;
  await image.decode();
  const { width, height } = image;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, width, height);
  const pixels = width * height;
  const colorAt = (i) => [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];
  const difference = (a, b) => a.reduce((sum, v, i) => sum + Math.abs(v - b[i]), 0);
  let background = colorAt(0);

  /** When the logo sits inside a filled box, the box is the background too. */
  function removeBox() {
    let [left, right, top, bottom] = [width, 0, height, 0];
    for (let i = 0; i < pixels; i++) {
      if (difference(colorAt(i), background) <= 50) continue;
      const x = i % width;
      const y = Math.floor(i / width);
      [left, right] = [Math.min(left, x), Math.max(right, x)];
      [top, bottom] = [Math.min(top, y), Math.max(bottom, y)];
    }
    const inset = 8;
    const corners = [
      [left + inset, top + inset],
      [right - inset, top + inset],
      [left + inset, bottom - inset],
      [right - inset, bottom - inset],
    ].map(([x, y]) => colorAt(y * width + x));
    const even = corners.every((color) => color.every((v, i) => Math.abs(v - corners[0][i]) < 6));
    if (right - left <= 60 || !even || difference(corners[0], background) <= 50) return;
    background = corners[0];
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const inside =
          x >= left + inset && x <= right - inset && y >= top + inset && y <= bottom - inset;
        if (!inside) background.forEach((v, i) => (data[(y * width + x) * 4 + i] = v));
      }
    }
  }
  removeBox();

  const ink = new Uint8Array(pixels);
  const colors = {};
  let inkCount = 0;
  for (let i = 0; i < pixels; i++) {
    const color = colorAt(i);
    if (difference(color, background) <= 70) continue;
    ink[i] = 1;
    inkCount++;
    const shade = color.map((v) => v >> 4).join();
    (colors[shade] ??= { count: 0, color }).count++;
  }
  if (inkCount < 400) return { empty: true };

  /** Connected parts, usually letters. Parts much shorter than the tallest are small print. */
  const partOf = new Int32Array(pixels);
  function findParts() {
    const parts = [];
    for (let i = 0; i < pixels; i++) {
      if (!ink[i] || partOf[i]) continue;
      const id = parts.length + 1;
      const queue = [i];
      const members = [];
      let [top, bottom] = [height, 0];
      partOf[i] = id;
      while (queue.length) {
        const at = queue.pop();
        members.push(at);
        const x = at % width;
        const y = Math.floor(at / width);
        [top, bottom] = [Math.min(top, y), Math.max(bottom, y)];
        for (const [next, exists] of [
          [at - 1, x > 0],
          [at + 1, x < width - 1],
          [at - width, y > 0],
          [at + width, y < height - 1],
        ]) {
          if (!exists || !ink[next] || partOf[next]) continue;
          partOf[next] = id;
          queue.push(next);
        }
      }
      parts.push({ height: bottom - top + 1, members });
    }
    const tallest = Math.max(...parts.map((part) => part.height));
    for (const part of parts) {
      if (part.height < tallest * 0.45) for (const at of part.members) ink[at] = 0;
    }
  }
  findParts();

  /** Length of the unbroken run of ink through each pixel, along one direction. */
  function runLengths(lines, length, indexOf) {
    const runs = new Uint16Array(pixels);
    for (let line = 0; line < lines; line++) {
      for (let start = 0; start < length;) {
        if (!ink[indexOf(line, start)]) {
          start++;
          continue;
        }
        let end = start;
        while (end < length && ink[indexOf(line, end)]) end++;
        for (let at = start; at < end; at++) runs[indexOf(line, at)] = end - start;
        start = end;
      }
    }
    return runs;
  }
  const across = runLengths(height, width, (y, x) => y * width + x);
  const down = runLengths(width, height, (x, y) => y * width + x);

  const median = (list) => {
    if (!list || list.length < 120) return null;
    return [...list].sort((a, b) => a - b)[list.length >> 1];
  };
  // A pixel belongs to a vertical stroke when its run is much longer down than across.
  const verticals = [];
  const horizontals = [];
  const parts = {};
  for (let i = 0; i < pixels; i++) {
    if (!ink[i]) continue;
    const part = (parts[partOf[i]] ??= { pixels: 0, verticals: [], horizontals: [] });
    part.pixels++;
    if (down[i] > 2.6 * across[i]) {
      verticals.push(across[i]);
      part.verticals.push(across[i]);
    } else if (across[i] > 2.6 * down[i]) {
      horizontals.push(down[i]);
      part.horizontals.push(down[i]);
    }
  }
  const thickness = Math.max(median(verticals) || 0, median(horizontals) || 0) || null;

  /** Outlines of the shapes, walked along the edges between pixels. */
  function traceOutlines() {
    const filled = (x, y) => x >= 0 && y >= 0 && x < width && y < height && ink[y * width + x];
    const visited = new Set();
    const outlines = [];
    for (let y = 0; y <= height; y++) {
      for (let x = 0; x < width; x++) {
        if (!filled(x, y) || filled(x, y - 1) || visited.has(y * width + x)) continue;
        const outline = [];
        let [px, py, dx, dy] = [x, y, 1, 0];
        let steps = 0;
        do {
          if (dx === 1 && dy === 0) visited.add(py * width + px);
          outline.push([px, py]);
          px += dx;
          py += dy;
          const left = filled(px + (dx + dy - 1) / 2, py + (dy - dx - 1) / 2);
          const right = filled(px + (dx - dy - 1) / 2, py + (dy + dx - 1) / 2);
          if (left) [dx, dy] = [dy, -dx];
          else if (!right) [dx, dy] = [-dy, dx];
        } while ((px !== x || py !== y || dx !== 1 || dy !== 0) && ++steps < 40000);
        if (outline.length > 60) outlines.push(outline);
      }
    }
    return outlines;
  }

  /**
   * Corners of one outline. `turn` is the angle in degrees, positive on the outside of a shape;
   * `roundness` is the radius as a share of the stroke thickness.
   */
  function findCorners(outline) {
    const n = outline.length;
    const at = (list, i) => list[(i + n * 4) % n];
    const smoothing = Math.max(2, Math.round(thickness * 0.06));
    const smooth = outline.map((_, i) => {
      let [sx, sy] = [0, 0];
      for (let k = -smoothing; k <= smoothing; k++) {
        const [x, y] = at(outline, i + k);
        sx += x;
        sy += y;
      }
      return [sx / (2 * smoothing + 1), sy / (2 * smoothing + 1)];
    });
    const reach = Math.max(3, Math.round(thickness * 0.12));
    const direction = smooth.map((_, i) => {
      const [ax, ay] = at(smooth, i - reach);
      const [bx, by] = at(smooth, i + reach);
      return Math.atan2(by - ay, bx - ax);
    });
    const change = (i) => {
      let turn = at(direction, i + 1) - at(direction, i);
      while (turn > Math.PI) turn -= 2 * Math.PI;
      while (turn < -Math.PI) turn += 2 * Math.PI;
      return turn;
    };
    const curvature = outline.map((_, i) => {
      let sum = 0;
      for (let k = -reach; k < reach; k++) sum += change(i + k);
      return sum / (2 * reach);
    });
    const straight = 1 / (1.15 * thickness);
    const start = curvature.findIndex((c) => Math.abs(c) < straight);
    if (start < 0) return [];

    const corners = [];
    for (let k = 0; k < n;) {
      const first = curvature[(start + k) % n];
      if (Math.abs(first) < straight) {
        k++;
        continue;
      }
      const side = Math.sign(first);
      let turn = 0;
      let length = 0;
      while (k + length < n && curvature[(start + k + length) % n] * side >= straight) {
        turn += curvature[(start + k + length) % n];
        length++;
      }
      if (Math.abs(turn) > 0.85) {
        const radius = Math.max(0, (length - 2 * reach) / Math.abs(turn));
        corners.push({
          turn: +((turn * 180) / Math.PI).toFixed(0),
          roundness: +(radius / thickness).toFixed(3),
        });
      }
      k += length + 1;
    }
    return corners;
  }

  return {
    thickness,
    parts: Object.values(parts).map((part) => ({
      pixels: part.pixels,
      vertical: median(part.verticals) || 0,
      verticalPixels: part.verticals.length,
      horizontal: median(part.horizontals) || 0,
      horizontalPixels: part.horizontals.length,
    })),
    colors: Object.values(colors)
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)
      .map(({ count, color }) => ({
        share: +(count / inkCount).toFixed(3),
        color: '#' + color.map((v) => v.toString(16).padStart(2, '0')).join(''),
      })),
    corners: thickness ? traceOutlines().flatMap(findCorners) : [],
  };
}
