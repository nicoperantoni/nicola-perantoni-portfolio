import { next } from '@vercel/functions/middleware';
// The explicit .js extension is required: Vercel compiles middleware with
// Node module resolution (nodenext). It still resolves to ui.ts.
import { routes, type Locale } from './src/i18n/ui.js';

export const config = {
  // The "edge" runtime is deprecated on Vercel.
  runtime: 'nodejs',
  matcher: ['/', '/((?!_astro|_vercel)[^.]*)'],
};

const pairs = new Map<string, { lang: Locale; twin: string }>();
for (const r of Object.values(routes)) {
  pairs.set(r.it, { lang: 'it', twin: r.en });
  pairs.set(r.en, { lang: 'en', twin: r.it });
}

const BOT =
  /bot|crawl|spider|slurp|facebookexternalhit|facebot|linkedin|whatsapp|telegram|discord|preview|lighthouse|headless/i;

export function preferredLocale(header: string | null): Locale | null {
  if (!header) return null;
  const langs = header
    .split(',')
    .map((part, i) => {
      const [tag, ...params] = part.trim().split(';');
      const q = params.map((x) => x.trim()).find((x) => x.startsWith('q='));
      return { tag: tag.trim().toLowerCase(), q: q ? Number(q.slice(2)) : 1, i };
    })
    .filter((l) => l.tag && l.tag !== '*' && !Number.isNaN(l.q) && l.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  if (!langs.length) return null;
  return langs[0].tag.split('-')[0] === 'it' ? 'it' : 'en';
}

export default function middleware(request: Request): Response {
  const url = new URL(request.url);
  const path = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
  const page = pairs.get(path);
  if (!page) return next();
  if (BOT.test(request.headers.get('user-agent') ?? ''))
    // No Accept-Language (search engines, social previews): no redirect, so
    // crawlers keep seeing both versions, linked by hreflang.
    return next({ headers: { Vary: 'Accept-Language' } });

  const wanted = preferredLocale(request.headers.get('accept-language'));
  if (!wanted || wanted === page.lang) return next({ headers: { Vary: 'Accept-Language' } });

  const target = new URL(page.twin + url.search, url);
  return new Response(null, {
    status: 307,
    headers: {
      Location: target.href,
      Vary: 'Accept-Language',
      'Cache-Control': 'private, no-store',
    },
  });
}
