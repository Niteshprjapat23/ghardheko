const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

/** Local-dev uploads come back as "/uploads/x.jpg"; Cloudinary URLs are absolute. */
export const mediaUrl = (u) => (u && u.startsWith('/') ? BASE + u : u);

async function request(path, options) {
  let res;
  try {
    res = await fetch(BASE + path, options);
  } catch {
    throw new Error('Cannot reach the server. Please check your connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

const json = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
});

export const fetchListings = () => request('/api/listings');
export const createListing = (formData) => request('/api/listings', { method: 'POST', body: formData });
export const removeListing = (id, pin) => request(`/api/listings/${id}`, json('DELETE', { pin }));
export const subscribe = (email) => request('/api/subscribe', json('POST', { email }));
