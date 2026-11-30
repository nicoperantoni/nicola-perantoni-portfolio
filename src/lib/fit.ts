export function fitWidth(h: HTMLElement) {
  h.style.fontSize = '100px';
  const r = document.createRange();
  r.selectNodeContents(h);
  h.style.fontSize = `calc(100cqi / ${(r.getBoundingClientRect().width / 100).toFixed(4)})`;
}

export async function fontsFor(els: Iterable<Element>): Promise<void> {
  const specs = new Set<string>();
  for (const el of els) {
    const s = getComputedStyle(el);
    specs.add(`${s.fontWeight} 100px ${s.fontFamily}`);
  }
  // Load each font explicitly: document.fonts.ready alone can resolve before
  // the browser has even started downloading it.
  await Promise.all([...specs].map((s) => document.fonts.load(s).catch(() => null)));
  await document.fonts.ready;
}
