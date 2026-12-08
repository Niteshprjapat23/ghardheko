// Safe localStorage helpers (storage can be blocked, e.g. private mode)
const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
};

// Listings created from this browser (the "Remove" option is only shown for these)
export const isMine = (id) => read('gd_mine').includes(id);
export const rememberMine = (id) => write('gd_mine', [...new Set([...read('gd_mine'), id])]);
export const forgetMine = (id) => write('gd_mine', read('gd_mine').filter((x) => x !== id));

// Wishlist
export const isWishlisted = (id) => read('gd_wishlist').includes(id);
export const toggleWishlist = (id) => {
  const list = read('gd_wishlist');
  const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
  write('gd_wishlist', next);
  return next.includes(id);
};
