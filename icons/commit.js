import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Commit', tr: 'Kod kaydı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['git commit', 'save changes to code', 'revision', 'code snapshot'],
    tr: ['commit', 'kod kaydetme', 'değişikliği işle', 'sürüm noktası'],
  },
};

export function draw(p) {
  return {
    // The node of `git-branch`, larger, on a single line.
    body: [circle(12, 12, 5.2)],
    lines: [`M${round(2 + capInset(p))} 12H7.4M16.6 12H${round(22 - capInset(p))}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'commit changes', 'commit message', 'last commit', 'initial commit', 'circle on a line',
    'dot on a line', 'point in history', 'check in code', 'push a commit', 'commit hash',
    'change set', 'single revision', 'code history point', 'latest commit', 'version point',
    'save point in code', 'bead on a string', 'ring on a wire', 'i committed the wrong thing',
    'undo last commit', 'amend commit', 'snapshot of the project', 'who wrote this line',
    'commits today', 'record my work in git', 'staged changes', 'sha', 'checkpoint in code',
  ],
  tr: [
    'commit at', 'commit mesajı', 'son commit', 'ilk commit', 'çizgi üstünde daire',
    'çizgi ortasında yuvarlak', 'geçmişte bir nokta', 'kodu kaydet', 'değişikliği kaydet',
    'kod geçmişindeki nokta', 'tek değişiklik', 'kayıt mesajı', 'son kod kaydı',
    'kaydedilen değişiklikler', 'kod kayıt noktası', 'komit', 'komit at', 'yaptığımı kayda geçir',
    'projenin o günkü hali', 'geri dönebileceğim nokta', 'ip üstünde boncuk',
    'çizgiye takılı halka', 'kim ne zaman yazmış kodu', 'commit geçmişi', 'bugün kaç commit attım',
    'değişiklik özeti yaz', 'tel üzerinde halka', 'kodun ara kaydı', 'yanlış commit attım',
    'gite gönder',
  ],
};
