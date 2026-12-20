import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.webp', {
  eager: true,
});
const byName = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.webp$/, ''),
    mod.default,
  ]),
);

export function photo(name: string): ImageMetadata {
  const img = byName[name];
  if (!img) throw new Error(`Foto mancante in src/assets/photos: ${name}.webp`);
  return img;
}

export const HOME_PHOTOS = [
  'DSC02021',
  'PRN08515',
  'DSC02316',
  'PRN01229',
  'DSC02812',
  'PRN08173',
  'cervelo-soloist-2',
  'DSC01953',
  'DSC02613',
  'DSC08227',
  'veneto-classic-mcnulty-4',
  'cervelo-soloist-23',
  'DSC02547',
  'giro-emilia-kate-courtney-3',
  'PRN08339',
  'PRN09662',
];

export const SCALE_WIDTHS = [640, 960, 1280, 1440, 1920];
export const SCALE_SIZES = '(orientation: portrait) 100vw, 46vw';
export const SCALE_QUALITY = 70;
