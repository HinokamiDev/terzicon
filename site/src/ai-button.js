// The logos on the "Give it to an AI tool" button take turns once when it comes into view, and as long as
// the pointer is on it. Five seconds at most, so that nothing keeps moving next to what people read.
export const AI_LOGOS = [
  'logo-claude',
  'logo-chatgpt',
  'logo-gemini',
  'logo-github-copilot',
  'logo-cursor',
];

const TURN = 1000;

function takeTurns(button) {
  const logos = [...button.querySelectorAll('.ai-logos > *')];
  let at = 0;
  let timer;
  let isWatched = false;
  const show = (next) => {
    logos[at].classList.remove('on');
    logos[at].classList.add('gone');
    logos[next].classList.remove('gone');
    logos[next].classList.add('on');
    at = next;
  };
  const step = () => {
    show((at + 1) % logos.length);
    if (at === 0 && !isWatched) stop();
  };
  function stop() {
    clearInterval(timer);
    timer = null;
  }
  const start = () => (timer ??= setInterval(step, TURN));
  new IntersectionObserver(([{ isIntersecting }]) => (isIntersecting ? start() : stop()), {
    threshold: 1,
  }).observe(button);
  button.addEventListener('pointerenter', () => {
    isWatched = true;
    start();
  });
  button.addEventListener('pointerleave', () => (isWatched = false));
}

if (typeof document !== 'undefined' && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  document.querySelectorAll('.ai-button').forEach(takeTurns);
}
