// All icons, looked up by name. "cart" gives the drawing the brand prefers, "cart-wheels" a fixed one,
// and "cart+lock" puts a sign on it (combine.js).
import { INSIDE, OFF, describeCombination, fitOf, parseCombination } from './combine.js';

export function createLibrary(modules) {
  const icons = new Map();

  for (const [name, module] of Object.entries(modules)) {
    const { options = {}, variants } = module;
    icons.set(name, { name, ...module, options });
    for (const [key, variant] of Object.entries(variants || {})) {
      const { maxWeight = options.maxWeight, signCorner, accent } = variant;
      icons.set(`${name}-${key}`, {
        name: `${name}-${key}`,
        parent: name,
        draw: variant.draw,
        mark: variant.mark,
        about: { ...module.about, name: variant.name, words: variant.words },
        options: {
          maxWeight,
          signCorner,
          accent,
          notification: options.notification,
          half: options.half,
        },
      });
    }
  }

  /** Drawn icons that already say what a combination would: "package+check" is "delivered". */
  const drawn = new Map();
  for (const { name, mark, stands } of icons.values()) {
    if (mark) drawn.set([mark.base, mark.variant, mark.sign].filter(Boolean).join(' '), name);
    if (stands) drawn.set(stands, name);
  }

  const combined = new Map();
  /** The icon for "camera+off", made on the spot. Null when the name is something else. */
  function combine(name) {
    const wanted = parseCombination(name);
    const base = wanted && icons.get(wanted.base);
    // A logo keeps its shape, and one sign on another says nothing.
    if (!base || base.mark || base.stands || base.options.logo) return null;
    const { sign, inside } = wanted;
    const parent = base.parent || base.name;
    const variant = base.parent && base.name.slice(base.parent.length + 1);
    const known = !inside && drawn.get([parent, variant, sign].filter(Boolean).join(' '));
    if (known) return icons.get(known);
    const plain = `${base.name}-${sign}`;
    const own =
      (icons.has(plain) ? `${base.name}-with-${sign}` : plain) + (inside ? `-${INSIDE}` : '');
    if (!combined.has(own)) {
      combined.set(own, {
        name: own,
        combined: true,
        mark: { base: parent, variant, sign, inside },
        about: describeCombination({
          title: base.about?.name,
          about: get(parent).about,
          sign,
          inside,
        }),
        options: { maxWeight: base.options.maxWeight },
      });
    }
    return combined.get(own);
  }

  const get = (name) => {
    const icon = icons.get(name) || combine(name);
    if (!icon) throw new Error(`No icon called "${name}"`);
    return icon;
  };

  /** Follows a name to the drawing that this brand uses for it. */
  const resolve = (name, brand) => {
    const icon = get(name);
    if (!icon.variants) return icon;
    const key = brand.variants?.[name] || Object.keys(icon.variants)[0];
    return get(`${name}-${key}`);
  };

  /** Shapes of an icon for a profile. An icon with a sign gets the shapes of its base. */
  function shapesOf(name, profile, behindSign = false) {
    const icon = resolve(name, profile);
    if (!icon.mark) return { shape: icon.draw(profile, behindSign) };
    const { base, variant, sign, inside } = icon.mark;
    const baseIcon = variant ? get(`${base}-${variant}`) : resolve(base, profile);
    // Beside a corner sign some icons are drawn a little differently.
    const { shape } = shapesOf(baseIcon.name, profile, !inside && sign !== OFF);
    const fit = fitOf(baseIcon.name);
    if (sign === OFF) return { shape, sign, place: fit.slash === 'up' ? 'across-up' : 'across' };
    if (inside) {
      const bare = { ...shape, details: null, dots: null, holes: null, selected: null };
      return { shape: bare, sign, place: INSIDE, face: fit.face };
    }
    // Details that the sign would leave half visible go away: the clasp of a wallet, a store door.
    const { underSign } = get(base).options;
    const cleared = typeof underSign === 'function' ? underSign(shape) : underSign;
    const place =
      baseIcon.options.signCorner || get(base).options.signCorner || fit.corner || 'bottom';
    return { shape: { ...shape, ...(variant ? null : cleared) }, sign, place };
  }

  /** States an icon can show. Only icons with something to fill can be selected. */
  function statesOf(name) {
    const { options } = get(name);
    const states = ['default'];
    const { shape } = shapesOf(name, STATE_PROBE);
    if (shape.body?.length || shape.selected) states.push('selected');
    if (options.notification) states.push('badge', 'selected-badge');
    if (options.half) states.push('half');
    return states;
  }

  return { names: [...icons.keys()], get, resolve, shapesOf, statesOf };
}

const STATE_PROBE = { weight: 2, radius: 1.7, roundCaps: true };
