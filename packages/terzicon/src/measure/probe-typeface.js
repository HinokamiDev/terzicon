// Runs inside the page, where the typeface of the brand is loaded. It must not use anything from
// outside the function.
//
// Draws letters on a canvas and measures them: the height of H, the stem of l, and how round the
// end of l and the period are. `stack` is the whole font-family of the page, so that the browser
// chooses the typeface as it does for the text itself.
export async function probeTypeface({ stack, weights }) {
  const FONT_SIZE = 400;
  const [WIDTH, HEIGHT] = [900, 700];
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  for (const weight of weights) {
    await document.fonts.load(`${weight} 40px ${stack}`, 'HOlxağ').catch(() => {});
  }

  const draw = (letter, weight) => {
    context.clearRect(0, 0, WIDTH, HEIGHT);
    context.font = `${weight} ${FONT_SIZE}px ${stack}`;
    context.fillText(letter, 150, 500);
    const { data } = context.getImageData(0, 0, WIDTH, HEIGHT);
    return (x, y) => data[(y * WIDTH + x) * 4 + 3] / 255;
  };
  const bounds = (inkAt) => {
    const box = { left: WIDTH, right: 0, top: HEIGHT, bottom: 0, ink: 0 };
    for (let y = 0; y < HEIGHT; y++) {
      for (let x = 0; x < WIDTH; x++) {
        const ink = inkAt(x, y);
        box.ink += ink;
        if (ink <= 0.5) continue;
        box.left = Math.min(box.left, x);
        box.right = Math.max(box.right, x);
        box.top = Math.min(box.top, y);
        box.bottom = Math.max(box.bottom, y);
      }
    }
    return box;
  };

  const byWeight = {};
  for (const weight of weights) {
    const capital = bounds(draw('H', weight));
    const inkAt = draw('l', weight);
    const letter = bounds(inkAt);
    const middle = Math.round((letter.top + letter.bottom) / 2);
    let stem = 0;
    for (let x = 0; x < WIDTH; x++) stem += inkAt(x, middle);
    byWeight[weight] = {
      stem: +(stem / FONT_SIZE).toFixed(4),
      capHeight: +((capital.bottom - capital.top + 1) / FONT_SIZE).toFixed(3),
    };
  }
  // How much ink the upper end of l is missing at its outer corner: 0 for a square end, and 0.21 of
  // the square around that corner when the end is a half circle.
  const boldest = weights.at(-1);
  const inkOfL = draw('l', boldest);
  const l = bounds(inkOfL);
  const half = Math.round((l.right - l.left + 1) / 2);
  let missing = 0;
  for (let y = 0; y < half; y++) {
    for (let x = 0; x < half; x++) missing += 1 - inkOfL(l.right - x, l.bottom - y);
  }
  const endRoundness = +(missing / (half * half)).toFixed(3);

  // A square period fills its box, a round one about 0.79 of it.
  const period = bounds(draw('.', weights[0]));
  const box = (period.right - period.left + 1) * (period.bottom - period.top + 1);
  return { byWeight, endRoundness, periodFill: +(period.ink / box).toFixed(2) };
}
