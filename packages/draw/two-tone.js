// Which part of an icon gets the second color. The skeleton keeps the ink and one smaller part gets the
// accent: what is inside a body, or what stands beside it. Nobody has to color a thousand icons.

/** From the most telling part to the least. */
const INNER = ['dots', 'holes', 'details', 'solid'];

/** The subpaths of a list of paths, one by one. */
const strokesOf = (paths) => paths.flatMap((data) => data.split(/(?=M)/)).filter(Boolean);

/**
 * Splits the shapes of an icon in two. An icon made of one piece has no second part.
 *
 * @param {object} shape   from the draw function of an icon
 * @param {object} [mark]  the sign in its corner
 * @param {string} [part]  `options.accent` of the icon, where the rule picks the wrong part: "lines",
 *   "lines 0 2" for some of its strokes, "rest" for everything that the rule leaves in ink, or "none"
 * @returns {{ main: object, second: object, sign: boolean } | null}  `sign`: the sign has the accent
 */
export function splitShape(shape, mark, part) {
  if (part === 'none') return null;
  if (mark?.sign && !part) return { main: shape, second: {}, sign: true };
  const has = (key) => shape[key]?.length > 0;
  const split = (main, second) => ({ main, second, sign: false });
  const take = (key) => split({ ...shape, [key]: undefined }, { [key]: shape[key] });
  /** Some of several equal pieces. */
  const takeSome = (key, places) => {
    const pieces = key === 'body' ? shape.body : strokesOf(shape[key]);
    const isIn = (_, i) => places.includes(i);
    return split(
      { ...shape, [key]: pieces.filter((piece, i) => !isIn(piece, i)) },
      { [key]: pieces.filter(isIn) },
    );
  };

  if (part === 'rest') {
    const usual = splitShape(shape);
    const { gap } = shape; // room for a part in front belongs to the body, whatever its color
    return usual && split({ ...usual.second, gap }, { ...usual.main });
  }
  if (part) {
    const [key, ...places] = part.split(' ');
    if (!places.length) return take(key);
    const some = takeSome(key, places.map(Number));
    if (some.second[key].length) return some; // a small drawing may not have these pieces
  }
  const main = ['body', 'lines'].filter(has);
  const inner = main.length ? INNER.find(has) : null;
  if (inner) return take(inner);
  if (main.length === 2) return take('lines');
  if (!main.length) return null;
  const count = main[0] === 'body' ? shape.body.length : strokesOf(shape.lines).length;
  return count > 1 ? takeSome(main[0], [count - 1]) : null;
}
