import { circle, mapPin } from '#draw';

export const about = {
  name: { en: 'Route', tr: 'Güzergâh' },
  topic: 'Travel',
  sectors: ['travel', 'logistics', 'automotive'],
  words: {
    en: ['itinerary', 'path', 'way', 'course'],
    tr: ['rota', 'izlenecek yol', 'seyahat planı', 'hat'],
  },
};

export function draw() {
  return {
    // The road winds down from the start and ends under the tip of the pin.
    body: [mapPin(17.8, 14, 0.54)],
    solid: [circle(4.8, 4.8, 2.6)],
    lines: ['M4.8 4.8H7.4A3.9 3.9 0 0 1 7.4 12.6H7.2A4.2 4.2 0 0 0 7.2 21H17.8'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'from a to b', 'plan a route', 'trip plan', 'winding road to a pin', 'delivery route',
    'travel route', 'stops on the way', 'how far is it', 'journey', 'fastest route', 'hiking trail',
    'bus route', 'road trip', 'waypoints', 'driver route', 'distance between two places',
    'squiggly line between two points', 'which way are we going', 'trip start and finish', 'detour',
    'trail map', 'school bus path', 'tour program', 'shipping lanes', 'silk road', 'bike trail',
    'pickup and dropoff', 'travel plan with stops',
  ],
  tr: [
    'rota oluştur', 'rota planla', 'a noktasından b noktasına', 'hangi yoldan gidelim',
    'gezi rotası', 'teslimat rotası', 'güzergâh planı', 'yolculuk planı', 'kaç kilometre',
    'en kısa yol', 'duraklar arası', 'yürüyüş rotası', 'servis güzergâhı', 'kıvrılan yol',
    'başlangıç ve varış', 'kuryenin yolu', 'tur programı', 'iki nokta arası mesafe',
    'yolu şaşırdım', 'iki yer arası kıvrımlı çizgi', 'noktadan noktaya giden çizgi', 'rut',
    'nereden geçeceğiz', 'dolmuş hattı', 'okul servisi yolu', 'tur güzergâhımız',
    'bisiklet parkuru', 'parkur', 'lojistik hatları', 'mola yerleri', 'kervan yolu',
    'navigasyon rotası', 'seyrüsefer',
  ],
};
