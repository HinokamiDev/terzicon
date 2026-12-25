// Logos of other companies and projects. Unlike an icon a logo is not drawn again for a brand: it keeps
// its official shape, and only its size and its color follow. logos/logos.json says where each one is
// from and where its owner explains how to use it.

/** What the library needs to draw them: { 'logo-react': { draw, options } } */
export const drawLogos = (logos) =>
  Object.fromEntries(
    logos.map(({ name, path, color }) => [
      name,
      { draw: () => ({ solid: [path] }), options: { logo: true, color } },
    ]),
  );

/** The same with their names and words, as an icon file has them. */
export const logoModules = (logos) => {
  const drawings = drawLogos(logos);
  return Object.fromEntries(
    logos.map(({ name, title, group, sectors, words, source, guidelines, license }) => {
      const plain = title.toLowerCase();
      const about = {
        name: { en: `${title} logo`, tr: `${title} logosu` },
        label: { en: title, tr: title },
        topic: `${group} logos`,
        sectors,
        words: { en: [plain, ...words.en], tr: [plain, ...words.tr] },
        logo: { source, guidelines, license },
      };
      return [name, { ...drawings[name], about }];
    }),
  );
};
