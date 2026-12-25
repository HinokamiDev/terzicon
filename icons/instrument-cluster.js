import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Instrument cluster', tr: 'Gösterge paneli' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: { en: ['digital cockpit'], tr: ['dijital gösterge', 'kadran'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 4, 20, 16), evenRadius(p, 3))],
    details: p.simple
      ? ['M6.6 15.4A4 4 0 1 1 13 15.4', 'M17.4 9V15']
      : ['M6.2 15.8A4.3 4.3 0 1 1 12.8 15.8', 'M9.5 13L11.2 11.2', 'M17.6 8.6V10M17.6 14V15.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'instrument cluster', 'digital cockpit', 'dashboard', 'instrument panel', 'driver display',
    'gauge cluster', 'cockpit', 'car dashboard', 'digital cluster', 'dash', 'driver screen',
    'dials', 'warning light came on', 'screen behind the wheel', 'whats that light', 'odometer',
    'trip computer', 'clocks in the car', 'speed and fuel display', 'driver information',
    'car interior screen', 'binnacle', 'readouts in front of driver',
  ],
  tr: [
    'gösterge paneli', 'dijital gösterge', 'kadran', 'araç göstergesi', 'sürücü ekranı',
    'dijital kokpit', 'kokpit', 'göğüs paneli', 'ön konsol ekranı', 'gösterge ekranı',
    'sürücü bilgi ekranı', 'direksiyon arkası ekran', 'arabanın göstergeleri',
    'ikaz ışıkları paneli', 'şu ışık niye yandı', 'sürerken önümdeki ekran', 'kaç km yapmış görmek',
    'motor arıza lambası', 'torpido üstü ekran', 'ibreler ve saatler', 'araba içi göstergeler',
    'hız ve yakıtı gösteren yer', 'yolculuk bilgisayarı', 'ön göğüs',
    'direksiyonun ardındaki saatler', 'araç içi dijital ekran', 'şoförün baktığı ekran',
    'uyarı lambaları', 'kontak açınca yanan', 'renkli sürüş bilgisi',
  ],
};
