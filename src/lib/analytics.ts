declare global {
  interface Window {
    gtag?: (command: 'event', name: string, params: Record<string, string>) => void;
    google_tag_manager?: unknown;
  }
}

const METHODS = { email: '[data-email]', whatsapp: '[data-wa]', instagram: '[data-ig]' };

// PDF downloads are not here: GA4's enhanced measurement already records them.
export function trackContacts() {
  document.addEventListener('click', (ev) => {
    // Set by Google's library, so only after consent. Events queued earlier
    // would otherwise be sent retroactively as soon as the visitor accepts.
    if (!window.google_tag_manager) return;
    const link = (ev.target as Element).closest('a');
    if (!link) return;
    const method = Object.entries(METHODS).find(([, selector]) => link.matches(selector))?.[0];
    if (method) window.gtag?.('event', 'contact', { method });
  });
}
