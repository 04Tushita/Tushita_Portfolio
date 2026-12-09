// Files in /public are served from the site root. The preview build sets __ASSET_BASE__ to './'.
/* global __ASSET_BASE__ */
const BASE = typeof __ASSET_BASE__ !== 'undefined' ? __ASSET_BASE__ : '/';
export const asset = (p) => BASE + p.replace(/^\//, '');
