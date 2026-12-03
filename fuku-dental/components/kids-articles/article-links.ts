export function clinicPath(href: string): string | null {
  if (href.startsWith('/') && !href.startsWith('//')) return href;
  try {
    const url = new URL(href);
    return url.origin === 'https://fshika.com' ? `${url.pathname}${url.search}${url.hash}` : null;
  } catch { return null; }
}
