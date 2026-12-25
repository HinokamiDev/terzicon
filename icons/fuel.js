export const about = {
  name: { en: 'Fuel', tr: 'Yakıt' },
  hint: { en: 'Fuel or fuel consumption.', tr: 'Yakıt ya da tüketim.' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: {
    en: ['petrol', 'gasoline', 'drop'],
    tr: ['benzin', 'yakıt bilgileri', 'damla', 'akaryakıt'],
  },
  aliases: { sfSymbols: ['drop'] },
};

export function draw(p) {
  return {
    body: [
      `M12 ${p.radius > 1 ? 2.4 : 2}C${p.radius > 1 ? '12.5 2.4 19.4 10 19.4 14.6' : '12 2 19.4 10 19.4 14.6'}A7.4 7.4 0 0 1 4.6 14.6C4.6 10 ${p.radius > 1 ? '11.5 2.4 12 2.4z' : '12 2 12 2z'}`,
    ],
    details: p.simple ? null : ['M8.2 14.8A3.8 3.8 0 0 0 12 18.6'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fuel', 'gas', 'fuel pump', 'gas station', 'petrol station', 'diesel', 'fuel consumption',
    'refuel', 'fill up', 'fuel type', 'mileage', 'out of gas', 'fill the tank', 'unleaded',
    'litres per hundred km', 'how thirsty is it', 'nozzle and hose', 'service station', 'gasoline',
    'tank size', 'gas prices', 'fuel economy', 'petrol gauge', 'filling station', 'fuel price',
    'gas pump', 'nearest gas',
  ],
  tr: [
    'yakıt', 'benzin', 'akaryakıt', 'petrol', 'mazot', 'dizel', 'benzin pompası', 'yakıt tüketimi',
    'benzin istasyonu', 'depo', 'yakıt tipi', 'yakıt bilgileri', 'benzinlik', 'depoyu doldur',
    'kaç yakar', 'pompa', 'benzin bitti', 'arabaya ne konuyor', 'gaz', 'lpg', 'motorin',
    'kurşunsuz', 'fulle', 'yüz kilometrede kaç litre', 'litre fiyatı', 'depo kaç litre alır',
    'hortumlu istasyon makinesi', 'tüketim değerleri', 'çok mu yakıyor', 'araç yakacağı',
    'benzin göstergesi', 'akaryakıt istasyonu', 'benzinci', 'yakıt pompası', 'yakıt al',
    'en yakın benzinlik', 'gaz istasyonu', 'yakıt fiyatları',
  ],
};
