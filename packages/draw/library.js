// All icons, looked up by name. "cart" gives the drawing the brand prefers, "cart-wheels" a fixed one.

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

  const get = (name) => {
    const icon = icons.get(name);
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
    const { base, variant, sign } = icon.mark;
    const baseIcon = variant ? get(`${base}-${variant}`) : resolve(base, profile);
    const { shape } = shapesOf(baseIcon.name, profile, true);
    // Details that the sign would leave half visible go away: the clasp of a wallet, a store door.
    const { underSign } = get(base).options;
    const cleared = typeof underSign === 'function' ? underSign(shape) : underSign;
    const corner = baseIcon.options.signCorner || get(base).options.signCorner || 'bottom';
    return { shape: { ...shape, ...(variant ? null : cleared) }, sign, corner };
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
