// Small adjustments to a brand profile, used while drawing.
//
// A profile (always called `p`) carries what makes a brand look like itself:
//   weight      line thickness in grid units
//   radius      corner radius, 0 for sharp brands; `sharp` is true when it is 0
//   corners     optional multiplier for each corner: [top left, top right, bottom right, bottom left]
//   roundCaps   round line ends
//   roundDots   round dots even when line ends are flat
//   contrast    thickness of horizontals relative to verticals, for logos with thick and thin strokes
//   awning      'flat' or 'scalloped', the roof of the store icons
//   squareHub   angular steering wheel hub
//   simple      true at 16 px and next to text, where small details are left out
//   text        true next to text

/** Same brand, sharp corners. */
export const noRadius = (p) => ({ ...p, radius: 0 });

/** Same brand, corners no rounder than `max`. */
export const maxRadius = (p, max) => ({ ...p, radius: Math.min(p.radius, max) });

/** Like maxRadius, and all four corners equal even if the brand rounds only some of them. */
export const evenRadius = (p, max) => ({
  ...p,
  corners: null,
  radius: Math.min(p.radius, max),
});

/** A line with round caps reaches half its weight past its end; this is that overshoot. */
export const capInset = (p) => (p.roundCaps ? p.weight / 2 : 0);

/** How far the point of an arrow must stay from the edge to touch it exactly. */
export const tipInset = (p) => (p.roundCaps ? p.weight / 2 : p.weight * 0.71);

/** Where a line must start so that it visibly begins at 2. */
export const edge = (p) => 2 + capInset(p);
