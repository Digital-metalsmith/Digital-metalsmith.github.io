const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the site's base path. */
export const url = (path = '/') => `${base}${path.startsWith('/') ? path : `/${path}`}`;
