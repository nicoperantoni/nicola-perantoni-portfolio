import { gsap } from 'gsap';
import { reduced } from './env';
import { initMenu, showMenuButton } from './menu';
import { fillContacts } from './contacts';
import { fitWidth, fontsFor } from './fit';
import { initArrival, isArriving } from './transition';

const headline = document.getElementById('headline')!;
const points = [...document.querySelectorAll<HTMLElement>('.rows > li')];

initMenu();
fillContacts();

const ready = fontsFor([headline]).then(() => {
  fitWidth(headline);
  document.body.classList.add('is-ready');
});

const entered = isArriving()
  ? initArrival({ ready, reveal: () => revealRows(true) })
  : ready.then(() => revealRows(false));
entered.then(() => showMenuButton());

function revealRows(arriving: boolean) {
  if (reduced) return;
  const docTop = (el: HTMLElement) => {
    let y = 0;
    for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null)
      y += n.offsetTop;
    return y;
  };
  const later = arriving
    ? points.filter((li) => docTop(li) - window.scrollY > window.innerHeight * 0.9)
    : points;
  if (!later.length) return;

  gsap.set(later, { '--line': 0 });
  gsap.set(
    later.map((li) => [...li.children]),
    { yPercent: 30, autoAlpha: 0 },
  );
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        gsap
          .timeline()
          .to(e.target, { '--line': 1, duration: 1, ease: 'expo.inOut' }, 0)
          .to(
            e.target.children,
            { yPercent: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.08 },
            0.25,
          );
      }),
    { threshold: 0.25 },
  );
  later.forEach((li) => io.observe(li));
}
