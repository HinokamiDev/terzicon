// Icons as a grid of small cells, to measure how thick a drawing is at every spot.

/** Cells for each unit of the 24 unit grid. */
export const STEPS = 12;
const SIDE = 24 * STEPS;

function polygons(data) {
  const shapes = [];
  let points;
  let from;
  for (const [, command, text] of data.matchAll(/([MLHVCQZ])([^MLHVCQZ]*)/gi)) {
    const n = (text.match(/-?\d*\.?\d+/g) || []).map(Number);
    if (command === 'M') {
      points = [n];
      shapes.push(points);
    } else if (command === 'L') points.push(n);
    else if (command === 'H') points.push([n[0], from[1]]);
    else if (command === 'V') points.push([from[0], n[0]]);
    else if (command === 'C' || command === 'Q') {
      const all = [
        from,
        ...Array.from({ length: n.length / 2 }, (_, i) => [n[i * 2], n[i * 2 + 1]]),
      ];
      for (let step = 1; step <= 12; step++) {
        let row = all;
        const t = step / 12;
        while (row.length > 1) {
          row = row.slice(1).map((b, i) => b.map((v, k) => row[i][k] * (1 - t) + v * t));
        }
        points.push(row[0]);
      }
    } else if (!/z/i.test(command)) throw new Error(`Unexpected ${command} in a flat drawing`);
    from = points.at(-1);
  }
  return shapes;
}

/** 1 for every cell whose center is inside one of the paths. */
export function fillGrid(paths) {
  const grid = new Uint8Array(SIDE * SIDE);
  for (const data of paths) {
    const shapes = polygons(data);
    for (let row = 0; row < SIDE; row++) {
      const y = (row + 0.5) / STEPS;
      const crossings = [];
      for (const points of shapes) {
        points.forEach(([x1, y1], i) => {
          const [x2, y2] = points[(i + 1) % points.length];
          if (y1 <= y !== y2 <= y) crossings.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1));
        });
      }
      crossings.sort((a, b) => a - b);
      for (let i = 0; i + 1 < crossings.length; i += 2) {
        const start = Math.max(0, Math.ceil(crossings[i] * STEPS - 0.5));
        const end = Math.min(SIDE - 1, Math.floor(crossings[i + 1] * STEPS - 0.5));
        for (let column = start; column <= end; column++) grid[row * SIDE + column] = 1;
      }
    }
  }
  return grid;
}

/** Distance from every cell to the nearest cell that holds `value`, in cells. */
export function distanceTo(grid, value) {
  const far = 1e9;
  const down = new Float64Array(SIDE * SIDE);
  for (let x = 0; x < SIDE; x++) {
    let gap = far;
    for (let y = 0; y < SIDE; y++) {
      gap = grid[y * SIDE + x] === value ? 0 : gap + 1;
      down[y * SIDE + x] = gap;
    }
    gap = far;
    for (let y = SIDE - 1; y >= 0; y--) {
      gap = grid[y * SIDE + x] === value ? 0 : gap + 1;
      if (gap < down[y * SIDE + x]) down[y * SIDE + x] = gap;
    }
  }
  // Lower envelope of parabolas, one row at a time.
  const result = new Float64Array(SIDE * SIDE);
  const at = new Int32Array(SIDE);
  const border = new Float64Array(SIDE + 1);
  for (let y = 0; y < SIDE; y++) {
    const height = (x) => down[y * SIDE + x] ** 2;
    let last = 0;
    at[0] = 0;
    border[0] = -Infinity;
    border[1] = Infinity;
    for (let x = 1; x < SIDE; x++) {
      const meet = (other) =>
        (height(x) + x * x - height(other) - other * other) / (2 * (x - other));
      let s = meet(at[last]);
      while (s <= border[last]) s = meet(at[--last]);
      at[++last] = x;
      border[last] = s;
      border[last + 1] = Infinity;
    }
    for (let x = 0, k = 0; x < SIDE; x++) {
      while (border[k + 1] < x) k++;
      result[y * SIDE + x] = Math.sqrt((x - at[k]) ** 2 + height(at[k]));
    }
  }
  return result;
}

/** Connected pieces with their area and bounds in grid units. */
export function piecesOf(grid) {
  const seen = new Uint8Array(SIDE * SIDE);
  const pieces = [];
  for (let start = 0; start < grid.length; start++) {
    if (!grid[start] || seen[start]) continue;
    const cells = [start];
    seen[start] = 1;
    let [left, top, right, bottom] = [SIDE, SIDE, 0, 0];
    for (let i = 0; i < cells.length; i++) {
      const x = cells[i] % SIDE;
      const y = (cells[i] - x) / SIDE;
      left = Math.min(left, x);
      right = Math.max(right, x + 1);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y + 1);
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const next = (y + dy) * SIDE + x + dx;
        if (x + dx < 0 || x + dx >= SIDE || !grid[next] || seen[next]) continue;
        seen[next] = 1;
        cells.push(next);
      }
    }
    pieces.push({
      cells,
      area: cells.length / STEPS / STEPS,
      left: left / STEPS,
      top: top / STEPS,
      right: right / STEPS,
      bottom: bottom / STEPS,
    });
  }
  return pieces;
}
