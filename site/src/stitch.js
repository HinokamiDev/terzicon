// Moves the thread over the shop page. Every icon it passes is drawn again, from the plain set to the
// brand, and springs a little on the way.
import { texts } from './i18n.js';
import { drawStitched } from './look.js';
import { drawShop } from './shop.js';

const REST = 0.745; // where the thread stops by itself: most icons are the brand's, some are not yet
const REST_ON_PHONE = 0.5;
const STIFFNESS = 260;
const DAMPING = 24;
const HANDLE = 38; // half of its width
const GAP = 12;

export function createStitch(language) {
  const $ = (selector) => document.querySelector(selector);
  const [stage, page, thread] = [$('#shop-stage'), $('#shop'), $('#thread')];
  const [yours, theirs] = [$('.thread-yours'), $('.thread-theirs')];
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const narrow = matchMedia('(max-width: 760px)');
  const rest = () => (narrow.matches ? REST_ON_PHONE : REST);

  let icons = [];
  let brand;
  let x = 0;
  let goal = 0;
  let isHeld = false;
  let wasSeen = false;
  let isDressed = false;
  let visible = false;
  let frame = 0;
  let last = 0;

  const paint = (icon) => {
    icon.element.innerHTML = drawStitched(
      brand,
      icon.name,
      icon,
      Math.min(1, Math.max(0, icon.share)),
    );
  };
  /** Where each icon stands. Pictures and fonts can move them, so this runs again when they arrive. */
  function measure() {
    const { left, width } = stage.getBoundingClientRect();
    for (const icon of icons) {
      const box = icon.element.getBoundingClientRect();
      icon.place = (box.left + box.width / 2 - left) / width;
    }
  }

  function placeThread() {
    thread.style.left = `${x * 100}%`;
    // At the ends the handle stays on the screen.
    const at = x * stage.clientWidth;
    const shift = Math.max(0, HANDLE - at) - Math.max(0, at + HANDLE - stage.clientWidth);
    thread.style.setProperty('--shift', `${shift.toFixed(1)}px`);
    // A word that has no room beside the handle goes away.
    const free = at + shift - HANDLE - GAP;
    const freeAfter = stage.clientWidth - at - shift - HANDLE - GAP;
    thread.toggleAttribute('data-no-yours', free < yours.offsetWidth);
    thread.toggleAttribute('data-no-theirs', freeAfter < theirs.offsetWidth);
  }

  function step(now) {
    frame = 0;
    const seconds = Math.min(0.05, (now - last) / 1000);
    last = now;
    const pace = isHeld ? 22 : 3.2;
    x = calm.matches ? goal : x + (goal - x) * Math.min(1, seconds * pace);
    if (Math.abs(goal - x) < 0.0005) x = goal;
    placeThread();
    const percent = Math.round(x * 100);
    if (thread.getAttribute('aria-valuenow') !== String(percent)) {
      thread.setAttribute('aria-valuenow', percent);
    }
    let isMoving = x !== goal;
    for (const icon of icons) {
      const target = icon.place < x ? 1 : 0;
      if (icon.share === target && !icon.speed) continue;
      if (calm.matches) [icon.share, icon.speed] = [target, 0];
      else {
        icon.speed += ((target - icon.share) * STIFFNESS - icon.speed * DAMPING) * seconds;
        icon.share += icon.speed * seconds;
        if (Math.abs(target - icon.share) < 0.004 && Math.abs(icon.speed) < 0.05) {
          [icon.share, icon.speed] = [target, 0];
        }
      }
      icon.element.style.scale = 1 + Math.min(0.22, Math.abs(icon.speed) * 0.022);
      paint(icon);
      isMoving ||= icon.speed !== 0;
    }
    if (isMoving) wake();
  }
  /** Runs only while something moves and can be seen. */
  function wake() {
    if (frame || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  }
  function pull(to) {
    goal = Math.min(1, Math.max(0, to));
    wake();
  }

  const placeOf = ({ clientX }) => {
    const { left, width } = stage.getBoundingClientRect();
    return (clientX - left) / width;
  };
  let start = null;
  stage.addEventListener('pointerdown', (event) => {
    if (event.button) return;
    start = event;
    // With a finger the page may be about to scroll, so the thread waits for a move to the side.
    if (event.pointerType === 'mouse') hold(event);
  });
  function hold(event) {
    isHeld = true;
    wasSeen = true;
    thread.dataset.held = 'yes';
    stage.setPointerCapture(event.pointerId);
    pull(placeOf(event));
  }
  stage.addEventListener('pointermove', (event) => {
    if (isHeld) pull(placeOf(event));
    else if (start && Math.abs(event.clientX - start.clientX) > 6) hold(event);
  });
  for (const type of ['pointerup', 'pointercancel']) {
    stage.addEventListener(type, (event) => {
      const isTap = type === 'pointerup' && start && !isHeld;
      if (isTap) pull(placeOf(event));
      isHeld = false;
      start = null;
      delete thread.dataset.held;
    });
  }
  thread.addEventListener('keydown', (event) => {
    const steps = { ArrowRight: 0.05, ArrowUp: 0.05, ArrowLeft: -0.05, ArrowDown: -0.05 };
    const ends = { Home: 0, End: 1 };
    if (!(event.key in steps) && !(event.key in ends)) return;
    event.preventDefault();
    wasSeen = true;
    pull(event.key in ends ? ends[event.key] : goal + steps[event.key]);
  });

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (entry.intersectionRatio > 0.4 && !wasSeen) {
        wasSeen = true;
        pull(rest());
      }
      wake();
    },
    { threshold: [0, 0.4] },
  ).observe(stage);
  addEventListener('resize', () => {
    measure();
    wake();
  });

  thread.hidden = false;
  return {
    /** Puts another brand into the shop window. */
    dress(next, shop) {
      const before = new Map(icons.map((icon, i) => [i, icon.share]));
      brand = next;
      page.innerHTML = drawShop(shop, brand, language);
      thread.style.setProperty('--thread', brand.accent || brand.ink);
      thread.style.setProperty('--on-thread', shop.style['--shop-on-accent']);
      yours.textContent = shop.isNamed ? shop.name : texts[language].yours;
      icons = [...page.querySelectorAll('[data-stitch]')].map((element, i) => ({
        element,
        name: element.dataset.stitch,
        width: +element.dataset.width,
        state: element.dataset.state,
        share: before.get(i) ?? 0,
        speed: 0,
        place: 0,
      }));
      measure();
      icons.forEach(paint);
      placeThread();
      // A change has to show, also when the thread was pulled away to the left or has not come in yet.
      if (isDressed && goal < rest()) {
        wasSeen = true;
        pull(rest());
      }
      isDressed = true;
      wake();
      for (const image of page.querySelectorAll('img')) image.addEventListener('load', measure);
    },
  };
}
