// Puts the reasons and questions of settings.js into words, in English and Turkish.

const reasons = {
  ink: {
    en: ({ color, dark }) =>
      `line color ${color}: text in the header${dark ? ', on a dark background' : ''}`,
    tr: ({ color, dark }) =>
      `çizgi rengi ${color}: üst şeritteki yazı${dark ? ', koyu zeminde' : ''}`,
  },
  'default-ink': {
    en: ({ color }) => `line color ${color}: no readable text in the header, so a plain default`,
    tr: ({ color }) => `çizgi rengi ${color}: üst şeritte okunur yazı yok, sade varsayılan`,
  },
  accent: {
    en: ({ color, from }) =>
      `accent ${color}: ${{ logo: 'found in the logo', icon: 'the icon of the site', button: 'filled buttons' }[from]}`,
    tr: ({ color, from }) =>
      `vurgu ${color}: ${{ logo: 'logoda geçen renk', icon: 'sitenin simgesi', button: 'dolu düğmeler' }[from]}`,
  },
  'accent-tone': {
    en: ({ color, of, ratio }) =>
      `icons use ${color}: ${of} reaches only ${ratio.toFixed(2)} on this page and an icon needs 3`,
    tr: ({ color, of, ratio }) =>
      `ikonlarda ${color}: ${of} bu sayfada ${ratio.toFixed(2).replace('.', ',')} veriyor, ikon için 3 gerek`,
  },
  'round-logo': {
    en: ({ corners, round }) =>
      `round ends and corners: ${round} of ${corners} logo corners are round`,
    tr: ({ corners, round }) =>
      `uç ve köşe yuvarlak: logodaki ${corners} köşenin ${round} tanesi yuvarlak`,
  },
  corner: {
    en: ({ radius, from, control, percent, surfaces, sharpLogo }) => {
      const what = control === 'field' ? 'search box' : 'buttons';
      const cards = surfaces && `${surfaces.percent}% of cards rounded, ${surfaces.pixels} px`;
      const source = {
        pill: `pill-shaped ${what}${surfaces ? `; ${cards}` : ''}`,
        button: `${what} rounded by ${percent}% of their height`,
        square: `square ${what}`,
        surfaces: cards,
        nothing: 'no button or image on the site to measure a corner',
      }[from];
      return `corner ${radius}: ${source}${sharpLogo ? '; sharp logo' : ''}`;
    },
    tr: ({ radius, from, control, percent, surfaces, sharpLogo }) => {
      const what = control === 'field' ? 'arama kutusu' : 'düğme';
      const cards =
        surfaces &&
        `kartların yüzde ${surfaces.percent} kadarı yuvarlak, ${surfaces.pixels} piksel`;
      const source = {
        pill: `${what} hap biçiminde${surfaces ? `; ${cards}` : ''}`,
        button: `${what} köşesi, boyunun yüzde ${percent} kadarı`,
        square: `${what} köşeleri keskin`,
        surfaces: cards,
        nothing: 'sitede köşe ölçülecek düğme ya da görsel bulunamadı',
      }[from];
      return `köşe ${radius}: ${source}${sharpLogo ? '; logo keskin' : ''}`;
    },
  },
  contrast: {
    en: ({ letters, ratio }) =>
      `thin horizontals: across ${letters} letters, horizontals are ${ratio} times the verticals`,
    tr: ({ letters, ratio }) =>
      `yatay ince: ${letters} harfin ortancasında yatay çizgi dikeyin ${ratio} katı`,
  },
  'round-dots': {
    en: () => 'round dots: the typeface has round dots',
    tr: () => 'yuvarlak nokta: yazının noktası da yuvarlak',
  },
  weight: {
    en: ({ family, weight, withoutMenu }) =>
      `weight: ${withoutMenu ? 'no menu found, main page text' : 'menu text'} ${family} ${weight}`,
    tr: ({ family, weight, withoutMenu }) =>
      `kalınlık: ${withoutMenu ? 'üst menü bulunamadı, sayfanın yazısı' : 'menü yazısı'} ${family} ${weight}`,
  },
  'lighter-weight': {
    en: ({ weight, menu }) =>
      `weight ${weight}: menu weight ${menu} is too heavy for an icon that stands alone`,
    tr: ({ weight, menu }) => `kalınlık ${weight}: menü ${menu} tek başına ikonu boğuyor`,
  },
  chosen: {
    en: ({ setting, value }) =>
      `${{ ink: 'line color', accent: 'accent', corner: 'corner', weight: 'weight' }[setting]} ${value}: chosen by hand`,
    tr: ({ setting, value }) =>
      `${{ ink: 'çizgi rengi', accent: 'vurgu', corner: 'köşe', weight: 'kalınlık' }[setting]} ${value}: elle verildi`,
  },
  'by-hand': {
    en: () => 'not measured: the settings were given by hand',
    tr: () => 'ölçülmedi: ayarlar elle verildi',
  },
};

const questions = {
  accent: {
    en: ({ color }) =>
      `${color} appears on the page, but not in the logo or the icon: use it as the accent?`,
    tr: ({ color }) =>
      `${color} sayfada var ama logoda ve simgede yok: vurgu olarak kullanılsın mı?`,
  },
  secondary: {
    en: ({ color }) => `the logo has a second color, ${color}: use it for round dots?`,
    tr: ({ color }) => `logoda ikinci bir renk var, ${color}: yuvarlak noktalarda kullanılsın mı?`,
  },
  'no-logo': {
    en: () =>
      'the logo could not be measured, corners come from buttons and images: is that right?',
    tr: () => 'logo ölçülemedi, köşe düğme ve görsellerden alındı: uygun mu?',
  },
};

export const explainReason = (reason, language) => reasons[reason.id][language](reason);
export const explainQuestion = (question, language) => questions[question.id][language](question);
