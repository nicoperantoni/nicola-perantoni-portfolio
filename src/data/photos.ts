import type { ImageMetadata } from 'astro';

// Tutte le foto in src/assets/photos, per nome file (senza estensione):
// Astro ne genera le varianti AVIF/WebP alle varie larghezze in fase di build.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.webp', { eager: true });
const byName = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace(/\.webp$/, ''), mod.default]),
);

export function photo(name: string): ImageMetadata {
  const img = byName[name];
  if (!img) throw new Error(`Foto mancante in src/assets/photos: ${name}.webp`);
  return img;
}

// Sequenza della scala in Home: ritratti e primi piani alternati a scene
// di gara, mosso e panoramiche. Sorgenti WebP a 3000 px sul lato lungo,
// convertite dagli originali (sRGB, senza metadati).
export const HOME_PHOTOS = [
  'DSC02021', 'PRN08515', 'DSC02316', 'PRN01229', 'DSC02812', 'PRN08173', 'DSC01953',
  'DSC02613', 'DSC08227', 'veneto-classic-mcnulty-4', 'DSC02547', 'giro-emilia-kate-courtney-3', 'PRN08339', 'PRN09662',
];

// Larghezze generate e larghezza a schermo delle foto della scala: la più
// grande che si vede da ferma (con il margine della parallasse) è circa il
// 46% della pagina in orizzontale e tutta la larghezza nella colonna
// verticale. Il browser sceglie la versione giusta per lo schermo, Retina
// compreso.
export const SCALE_WIDTHS = [640, 960, 1280, 1440, 1920];
export const SCALE_SIZES = '(orientation: portrait) 100vw, 46vw';
// Qualità di compressione delle versioni generate (AVIF e WebP): più alta
// di quella di serie, per foto nitide sugli schermi grandi.
export const SCALE_QUALITY = 70;
