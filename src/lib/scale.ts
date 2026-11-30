import { gsap } from 'gsap';
import { Observer } from 'gsap/Observer';
import { reduced } from './env';

gsap.registerPlugin(Observer);

const ASPECT = 2 / 3;
const R = 1.32;
const MAX_U = 2.6;
const PAD = 14;
const CENTER_W = 0.6;
const CENTER_H = 0.6;

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function initScale(stage: HTMLElement) {
  const items = [...stage.querySelectorAll<HTMLElement>('.scale-item')];
  const imgs = items.map((el) => el.querySelector('img')!);
  const n = items.length;

  let W = 0,
    H = 0,
    HS = 0,
    UC = 0,
    U0 = 0,
    PHASE = 0,
    hDraw = 0;
  let vertical = false;
  let L = 0;
  const unit = () => (vertical ? HS : ASPECT * HS);
  const start = () => (vertical ? 0 : PAD);
  const lenAt = (u: number) => unit() * Math.pow(R, u - UC);
  const posAt = (u: number) =>
    start() + (unit() * Math.pow(R, -UC) * (Math.pow(R, u) - 1)) / (R - 1);

  function measure() {
    W = window.innerWidth;
    H = window.innerHeight;
    vertical = H > W * 1.1;
    L = vertical ? H : W;
    if (vertical) {
      HS = Math.min((CENTER_W * W) / ASPECT, CENTER_H * H);
    } else {
      const LEFT = W <= 900 ? 1 : 2;
      let left = 0.5;
      for (let k = 1; k <= LEFT; k++) left += Math.pow(R, -k);
      const right = 0.5 + R;
      HS = Math.min(H, W / 2 / Math.min(left, right) / ASPECT);
    }
    let lo = -12,
      hi = 12;
    for (let k = 0; k < 40; k++) {
      UC = (lo + hi) / 2;
      if (posAt(UC) + lenAt(UC) / 2 < L / 2) lo = UC;
      else hi = UC;
    }
    UC = (lo + hi) / 2;
    PHASE = UC - Math.floor(UC);
    U0 = Math.floor(UC) - 3;
    hDraw = HS * Math.pow(R, MAX_U);
    items.forEach((el) => {
      el.style.width = `${ASPECT * hDraw}px`;
      el.style.height = `${hDraw}px`;
      el.style.transformOrigin = vertical ? '100% 0' : '0 100%';
    });
    stage.dataset.axis = vertical ? 'y' : 'x';
  }

  let target = 0,
    current = 0,
    snapTimer = 0,
    enabled = false;
  const MAX_OVERLAP = 0.1;
  let overlap = 0;
  const uOf = (i: number) => ((((i + current) % n) + n) % n) + U0 + PHASE;
  const isVisible = (i: number) => {
    const u = uOf(i);
    return posAt(u) + lenAt(u) > 0 && posAt(u) <= L;
  };

  function render() {
    for (let i = 0; i < n; i++) {
      const u = uOf(i);
      const el = items[i];
      const p = posAt(u) * (1 - overlap);
      if (p + lenAt(u) < 0 || p > L) {
        el.style.visibility = 'hidden';
        continue;
      }
      el.style.visibility = '';
      el.style.zIndex = String(Math.round((u - U0) * 10));
      const s = (HS * Math.pow(R, u - UC)) / hDraw;
      const at = vertical
        ? `${(W - ASPECT * hDraw).toFixed(2)}px, ${p.toFixed(2)}px`
        : `${p.toFixed(2)}px, ${(H - hDraw).toFixed(2)}px`;
      el.style.transform = `translate3d(${at}, 0) scale(${s.toFixed(4)})`;
      imgs[i].style.transform = `translate3d(${((u - UC) * -2.2).toFixed(2)}%, 0, 0)`;
    }
  }

  gsap.ticker.add(() => {
    const d = target - current;
    const moving = Math.abs(d) >= 0.0005;
    const want = reduced ? 0 : Math.min(MAX_OVERLAP, Math.abs(d * 0.09) * 2.2);
    const settled = Math.abs(want - overlap) < 0.0005;
    if (!moving && settled && overlap === 0) {
      if (current !== target) {
        current = target;
        render();
      }
      return;
    }
    if (moving) current += d * (reduced ? 1 : 0.09);
    else current = target;
    overlap = settled && want === 0 ? 0 : overlap + (want - overlap) * 0.12;
    render();
  });

  const nudge = (d: number) => {
    if (!enabled) return;
    target += d;
    clearTimeout(snapTimer);
    snapTimer = window.setTimeout(() => {
      target = Math.round(target);
    }, 140);
  };
  const step = (d: number) => {
    if (enabled) target = Math.round(target) + d;
  };

  const WHEEL = 0.0035,
    DRAG = 0.006;
  Observer.create({
    target: stage,
    type: 'wheel,touch,pointer',
    onChangeX: (self) => {
      if (vertical) return;
      nudge(self.deltaX * (self.event.type === 'wheel' ? WHEEL : DRAG));
    },
    onChangeY: (self) => {
      if (self.event.type === 'wheel') nudge(self.deltaY * WHEEL * (vertical ? -1 : 1));
      else if (vertical) nudge(self.deltaY * DRAG);
    },
    onPress: () => stage.classList.add('dragging'),
    onRelease: (self) => {
      stage.classList.remove('dragging');
      nudge(gsap.utils.clamp(-2, 2, (vertical ? self.velocityY : self.velocityX) * 0.0008));
    },
    tolerance: 2,
    preventDefault: true,
  });

  document.addEventListener('keydown', (ev) => {
    if (document.body.classList.contains('menu-open')) return;
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
      step(1);
      ev.preventDefault();
    }
    if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
      step(-1);
      ev.preventDefault();
    }
  });
  document.getElementById('scale-next')?.addEventListener('click', () => step(1));
  document.getElementById('scale-prev')?.addEventListener('click', () => step(-1));

  let downX = 0,
    downY = 0;
  stage.addEventListener('pointerdown', (ev) => {
    downX = ev.clientX;
    downY = ev.clientY;
  });
  items.forEach((el, i) =>
    el.addEventListener('click', (ev) => {
      if (!enabled || Math.hypot(ev.clientX - downX, ev.clientY - downY) > 6) return;
      target = Math.round(target + (UC - uOf(i)));
    }),
  );

  window.addEventListener('resize', () => {
    measure();
    render();
  });

  return {
    items,
    imgs,
    measure,
    render,
    enable: () => {
      enabled = true;
    },
    isVisible,
    centerIndex: () => items.findIndex((_, i) => Math.abs(uOf(i) - UC) < 0.01),
    distance: (i: number) => Math.abs(uOf(i) - UC),
    centerRect: (): Rect =>
      vertical
        ? { left: W - ASPECT * HS, top: posAt(UC), width: ASPECT * HS, height: HS }
        : { left: posAt(UC), top: H - HS, width: ASPECT * HS, height: HS },
  };
}

export type Scale = ReturnType<typeof initScale>;
