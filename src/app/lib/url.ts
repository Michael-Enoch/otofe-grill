const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

/**
 * Returns true only for links that are safe to render as an href: relative
 * same-origin paths, or absolute http(s)/mailto/tel links. Everything else
 * (in particular `javascript:` and `data:` URIs) is rejected.
 *
 * All contact links in this app are currently built from developer-controlled
 * config (env vars) or static local data, so there is no live injection
 * vector today. This guard is defense-in-depth so that if a link value ever
 * comes from a CMS, API, or user-editable source later, it can't silently
 * turn into a script-executing link.
 */
export function isSafeUrl(value: string | null | undefined): value is string {
  if (!value) return false;
  if (value.startsWith("/")) return true;

  try {
    const url = new URL(value, window.location.origin);
    return SAFE_PROTOCOLS.has(url.protocol);
  } catch {
    return false;
  }
}
