import { useState } from 'react';
import { Check, Heart, MapPin, BedDouble, Bath, Maximize } from 'lucide-react';
import Pic from './Pic.jsx';
import PropertyDetailModal from './PropertyDetailModal.jsx';
import { inr } from '../lib/data.js';
import { mediaUrl, removeListing } from '../lib/api.js';
import { forgetMine, isMine, isWishlisted, toggleWishlist } from '../lib/storage.js';

export default function PropertyCard({ p, onRemoved }) {
  const [liked, setLiked] = useState(() => isWishlisted(p._id));
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const cover = p.photos?.[0]?.url;

  const remove = async () => {
    setBusy(true);
    try {
      await removeListing(p._id, pin);
      forgetMine(p._id);
      onRemoved?.(p._id);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <article className="card flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-md">
      <div className="relative h-52 overflow-hidden">
        {cover ? (
          <div className="img-zoom absolute inset-0" role="img" aria-label={p.title} style={{ backgroundImage: `url(${mediaUrl(cover)})` }} />
        ) : (
          <Pic a={p.colors?.[0] || '#ffd9b0'} b={p.colors?.[1] || '#bfe3f5'} k={p.seed || 0} className="absolute inset-0" label={p.title} />
        )}
        <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-emerald-700">
          <Check className="h-3.5 w-3.5" />{p.sample ? 'Verified (demo)' : 'New listing'}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-navy/85 px-3 py-1 text-xs text-white">{p.type}</span>
        <button aria-label="Save to wishlist" aria-pressed={liked} onClick={() => setLiked(toggleWishlist(p._id))} className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white shadow transition hover:scale-110 ${liked ? 'text-red-500' : 'text-slate-400'}`}>
          <Heart className="h-5 w-5" fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-bold leading-snug">{p.title}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin className="h-4 w-4 text-saff" />{p.locality}, Jaipur</p>
        <p className="mt-3 text-2xl font-extrabold text-saff">{inr(p.rent)}<span className="text-sm font-medium text-slate-500"> /month</span></p>
        <div className="mt-4 grid grid-cols-3 gap-2 border-y border-slate-100 py-3 text-xs text-slate-600">
          <span className="flex items-center gap-1"><BedDouble className="h-4 w-4" />{p.bedrooms ? `${p.bedrooms} Beds` : 'Studio'}</span>
          <span className="flex items-center gap-1"><Bath className="h-4 w-4" />{p.bathrooms} Baths</span>
          <span className="flex items-center gap-1"><Maximize className="h-4 w-4" />{p.area || '—'} sq ft</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">{p.furnishing}</span>
          <button onClick={() => setOpen(true)} className="rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white transition hover:bg-saff">View Details</button>
        </div>
        {!p.sample && isMine(p._id) && (
          <div className="mt-3 border-t border-slate-100 pt-3 text-sm">
            {confirm ? (
              <div>
                <p className="font-semibold">Enter your PIN to remove this listing</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <input type="password" inputMode="numeric" maxLength={4} value={pin} onChange={(e) => { setPin(e.target.value); setError(''); }} aria-label="Remove PIN" className="w-28 rounded-xl border border-slate-300 px-3 py-1.5" />
                  <button disabled={busy || pin.length !== 4} onClick={remove} className="rounded-full bg-red-600 px-4 py-1.5 font-semibold text-white disabled:opacity-50">{busy ? 'Removing…' : 'Remove'}</button>
                  <button onClick={() => { setConfirm(false); setPin(''); setError(''); }} className="rounded-full border border-slate-300 px-4 py-1.5 font-semibold">Cancel</button>
                </div>
                {error && <p className="mt-1 text-red-600" role="alert">{error}</p>}
              </div>
            ) : (
              <button onClick={() => setConfirm(true)} className="font-semibold text-red-600 hover:underline">Remove listing / mark as rented</button>
            )}
          </div>
        )}
      </div>
      {open && <PropertyDetailModal p={p} onClose={() => setOpen(false)} />}
    </article>
  );
}
