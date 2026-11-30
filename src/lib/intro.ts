// Adapted from "Willem Loading Animation" by Osmo
// (https://codepen.io/osmosupply/pen/wBGYEMd), MIT License,
// Copyright (c) 2026 Osmo.
import { gsap } from 'gsap';
import type { Scale } from './scale';
import { reduced } from './env';

export const INTRO_KEY = 'sd-intro';

export const isIntro = () => document.documentElement.classList.contains('is-intro');

const loaded = (img: HTMLImageElement) =>
  img.complete
    ? Promise.resolve()
    : new Promise<void>((r) => {
        img.addEventListener('load', () => r(), { once: true });
        img.addEventListener('error', () => r(), { once: true });
      });
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function runIntro(scale: Scale, fonts: Promise<unknown>): Promise<void> {
  const html = document.documentElement;
  const intro = document.getElementById('intro')!;
  const box = document.getElementById('intro-box')!;
  const grow = document.getElementById('intro-grow')!;
  const wrap = document.getElementById('intro-wrap')!;
  const start = document.getElementById('intro-start')!;
  const end = document.getElementById('intro-end')!;
  const headline = document.getElementById('headline')!;

  const done = () => {
    intro.remove();
    html.classList.remove('is-intro');
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {}
    scale.enable();
  };

  await fonts;
  if (reduced) {
    done();
    return;
  }

  const ci = scale.centerIndex();
  const pick = scale.items
    .map((_, i) => i)
    .filter((i) => i !== ci)
    .slice(0, 4);
  const addImg = (i: number, z: number) => {
    const im = document.createElement('img');
    im.alt = '';
    im.src = scale.imgs[i].currentSrc || scale.imgs[i].src;
    im.style.zIndex = String(z);
    wrap.appendChild(im);
    return im;
  };
  const extras = pick.map((i, k) => addImg(i, pick.length - k + 1));
  const cover = addImg(ci, 1);

  const D = 0.8;
  const opening = gsap
    .timeline({ defaults: { ease: 'expo.inOut' } })
    .from('.intro-letter', { yPercent: 100, stagger: 0.018, duration: D })
    .fromTo(box, { width: '0em' }, { width: '1em', duration: D }, `<${D}`)
    .fromTo(grow, { width: '0%' }, { width: '100%', duration: D }, '<')
    .fromTo(start, { x: '0em' }, { x: '-0.05em', duration: D }, '<')
    .fromTo(end, { x: '0em' }, { x: '0.05em', duration: D }, '<');

  let isLoaded = false;
  const visible = scale.items.map((_, i) => i).filter(scale.isVisible);
  Promise.all(
    [...extras, cover].map(loaded).concat(visible.map((i) => loaded(scale.imgs[i]))),
  ).then(() => {
    isLoaded = true;
  });

  await opening.then();
  for (;;) {
    for (const im of extras) {
      await wait(250);
      gsap.to(im, { opacity: 0, duration: 0.05, ease: 'none' });
    }
    if (isLoaded) break;
    await wait(250);
    gsap.set(extras, { opacity: 1 });
  }
  await wait(250);

  const from = grow.getBoundingClientRect();
  const fly = document.createElement('div');
  fly.className = 'intro-fly';
  fly.appendChild(cover.cloneNode());
  Object.assign(fly.style, {
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
  });
  document.body.appendChild(fly);
  grow.style.visibility = 'hidden';

  const bx = box.getBoundingClientRect();
  const c = bx.left + bx.width / 2;
  const pushOut =
    2 * (Math.max(c, window.innerWidth - c) + (parseFloat(getComputedStyle(box).marginLeft) || 0)) +
    40;
  const others = scale.items
    .map((_, i) => i)
    .filter((i) => i !== ci)
    .sort((a, b) => scale.distance(a) - scale.distance(b));

  await new Promise<void>((resolve) =>
    gsap
      .timeline({
        defaults: { ease: 'expo.inOut' },
        onComplete: () => {
          fly.remove();
          done();
          resolve();
        },
      })
      .to(box, { width: pushOut, duration: 1.1 }, 0)
      .to(fly, { ...scale.centerRect(), duration: 1.1 }, 0)
      .add(() => {
        headline.style.visibility = 'visible';
      }, 0.65)
      .from('.hl', { yPercent: -100, duration: 0.9, ease: 'expo.out', stagger: 0.018 }, 0.65)
      .fromTo(
        '.home-claim',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' },
        1.0,
      )
      .add(() => {
        gsap.set(scale.imgs[ci], { clipPath: 'inset(0% 0% 0% 0%)' });
        fly.style.visibility = 'hidden';
      }, 1.1)
      .to(
        others.map((i) => scale.imgs[i]),
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'expo.out', stagger: 0.05 },
        1.0,
      )
      .fromTo(
        '.scale-arrows',
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        1.3,
      ),
  );
}
