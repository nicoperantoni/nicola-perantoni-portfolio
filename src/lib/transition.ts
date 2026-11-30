import { gsap } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { reduced } from './env';

gsap.registerPlugin(ScrambleTextPlugin);

export const TRANSITION_KEY = 'sd-transition';

export const isArriving = () => document.documentElement.classList.contains('is-arriving');

// Medium-width lowercase only: wider letters would push the word off screen.
const CHARS = 'abcdeghknopqsuvxyz';

interface ArrivalOptions {
  ready: Promise<unknown>;
  layout?: () => void;
  reveal?: () => void;
}

function toHeadline(word: HTMLElement, headline: HTMLElement) {
  const from = word.getBoundingClientRect();
  const to = headline.getBoundingClientRect();
  return {
    x: `+=${to.left + to.width / 2 - (from.left + from.width / 2)}`,
    y: `+=${to.top + to.height / 2 - (from.top + from.height / 2)}`,
    scale: to.width / from.width,
  };
}

export async function initArrival({ ready, layout, reveal }: ArrivalOptions): Promise<void> {
  const html = document.documentElement;
  const overlay = document.getElementById('arrival')!;
  const bg = document.getElementById('arrival-bg')!;
  const word = document.getElementById('arrival-word')!;
  const headline = document.getElementById('headline')!;
  const head = document.querySelector<HTMLElement>('.site-head')!;
  const body = [...document.querySelectorAll<HTMLElement>('.scale, .scale-arrows, .sub-body')];
  const title = headline.getAttribute('aria-label') ?? headline.textContent?.trim() ?? '';
  const start = word.textContent?.trim() || title;

  const finish = () => {
    html.classList.remove('is-arriving');
    overlay.remove();
    [head, ...body].forEach((el) => {
      el.style.visibility = '';
    });
    layout?.();
    (window as Window & { __sdUnlock?: () => void }).__sdUnlock?.();
  };

  await Promise.race([ready, new Promise((r) => setTimeout(r, 1200))]);
  if (reduced) {
    finish();
    reveal?.();
    return;
  }

  await new Promise<void>((resolve) => {
    const tl = gsap.timeline({
      onComplete: () => {
        finish();
        resolve();
      },
    });

    if (start !== title) {
      const inner = overlay.clientWidth - 2 * parseFloat(getComputedStyle(overlay).paddingLeft);
      tl.to(
        word,
        {
          duration: 0.8,
          scrambleText: { text: title, chars: CHARS, speed: 0.6, revealDelay: 0.25 },
        },
        0,
      ).to(word, { fontSize: inner * 0.084, duration: 0.35, ease: 'power2.out' }, 0);
    }

    let move: ReturnType<typeof toHeadline> | null = null;
    const m = () => (move ??= toHeadline(word, headline));
    const RISE = { duration: 1.05, ease: 'expo.inOut' };
    tl.add(() => {
      head.style.visibility = 'hidden';
      body.forEach((el) => {
        el.style.visibility = 'visible';
      });
      layout?.();
      reveal?.();
    })
      .addLabel('rise')
      .to(word, { x: () => m().x, y: () => m().y, scale: () => m().scale, ...RISE }, 'rise')
      .fromTo(
        body,
        { y: () => window.innerHeight * 0.6 },
        { y: 0, clearProps: 'transform', ...RISE },
        'rise',
      )
      .to(bg, { autoAlpha: 0, duration: 0.3, ease: 'power1.out' }, 'rise');
  });
}
