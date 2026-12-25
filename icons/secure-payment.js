export const about = {
  name: { en: 'Secure payment', tr: 'Güvenli ödeme' },
  hint: { en: 'Says the payment is secure.', tr: 'Ödemenin güvenli olduğu söyleniyor.' },
  topic: 'Payment',
  sectors: ['core'],
  words: {
    en: ['secure', 'security', 'protection', 'verified', 'safe', 'privacy', 'data privacy'],
    tr: ['güvenli', 'güvenlik', 'onaylı', 'gizlilik', 'veri gizliliği', 'bilgi güvenliği'],
  },
  aliases: { sfSymbols: ['checkmark.shield'], lucide: ['shield-check'] },
};

export function draw(p) {
  const shield =
    p.radius > 2
      ? 'M12.75 2.27L19.2 4.7A2 2 0 0 1 20.5 6.6V11.8C20.5 16.4 17.4 20 12.7 21.75A2 2 0 0 1 11.3 21.75C6.6 20 3.5 16.4 3.5 11.8V6.6A2 2 0 0 1 4.8 4.7L11.25 2.27A2 2 0 0 1 12.75 2.27z'
      : 'M12 2L20.5 5.2V11.8C20.5 16.6 17.2 20.2 12 22C6.8 20.2 3.5 16.6 3.5 11.8V5.2z';
  return { body: [shield], details: ['M7.8 11.9L11 15.1L16.4 9.2'] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'secure payment', 'secure', 'security', 'shield', 'protected', 'secure checkout',
    'safe shopping', 'shield with check', 'protection', 'buyer protection', 'safe payment',
    'trusted', 'is this site safe', 'can i trust you', 'wont get scammed', 'your card is safe',
    'peace of mind', 'knight shield', 'fraud protection', 'encrypted payment', 'worry free',
    'guarded', 'safe and sound', 'we protect your data',
  ],
  tr: [
    'güvenli ödeme', 'güvenli', 'güvenlik', 'kalkan', 'onaylı kalkan', 'korumalı alışveriş',
    'güvenli alışveriş', 'kart bilgilerim güvende mi', 'ödeme güvencesi', 'güvence',
    'dolandırılmak istemiyorum', 'şifreli ödeme', 'koruma', 'ssl', 'tikli kalkan', 'güvenilir',
    'kart numaram çalınmasın', 'bu siteye güvenebilir miyim', 'param kaybolur mu', 'sahte site mi',
    'emin olmak istiyorum', 'üç boyutlu doğrulama', 'içiniz rahat olsun', 'gönül rahatlığıyla al',
    'zırh', 'siper', 'şövalye kalkanı', 'korkmadan alışveriş', 'bilgileriniz saklanmaz',
    'kart bilgisi güvenliği', 'garantili ödeme', 'emniyetli',
  ],
};
