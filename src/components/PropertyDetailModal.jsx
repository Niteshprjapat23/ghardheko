import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, MapPin, Phone, Video, X } from 'lucide-react';
import { scene } from '../lib/scenes.js';
import { inr } from '../lib/data.js';
import { mediaUrl } from '../lib/api.js';

function buildMedia(p) {
  if (p.sample) {
    const [a, b] = p.colors;
    return [scene(a, b, p.seed), scene(b, a, p.seed + 1), scene(a, '#e9d5bd', p.seed + 2)].map((src) => ({ kind: 'scene', src }));
  }
  const media = [
    ...(p.photos || []).map((m) => ({ kind: 'image', src: mediaUrl(m.url) })),
    ...(p.videos || []).map((m) => ({ kind: 'video', src: mediaUrl(m.url) }))
  ];
  return media.length ? media : [{ kind: 'scene', src: scene('#ffd9b0', '#bfe3f5', 0) }];
}

export default function PropertyDetailModal({ p, onClose }) {
  const media = useMemo(() => buildMedia(p), [p]);
  const n = media.length;
  const [i, setI] = useState(0);
  const cur = media[i];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % n);
      if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [n, onClose]);

  const facts = [
    ['Type', p.type],
    ['Bedrooms', p.bedrooms || 'Studio'],
    ['Bathrooms', p.bathrooms],
    ['Area', p.area ? `${p.area} sq ft` : '—'],
    ['Furnishing', p.furnishing],
    ['Deposit', p.deposit ? inr(p.deposit) : '—']
  ];

  return createPortal(
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-navy/70 backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={p.title} className="mx-4 my-6 max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl md:mx-auto" onClick={(e) => e.stopPropagation()}>
        <div className="relative bg-slate-900">
          {cur.kind === 'video' ? (
            <video key={cur.src} src={cur.src} controls className="h-64 w-full bg-black object-contain md:h-[26rem]" />
          ) : cur.kind === 'image' ? (
            <img src={cur.src} alt={`${p.title} – photo ${i + 1}`} className="h-64 w-full object-cover md:h-[26rem]" />
          ) : (
            <div role="img" aria-label={`Illustration ${i + 1}`} className="h-64 bg-cover bg-center md:h-[26rem]" style={{ backgroundImage: cur.src }} />
          )}
          <button aria-label="Close" onClick={onClose} className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white shadow"><X className="h-5 w-5" /></button>
          {n > 1 && (
            <>
              <button aria-label="Previous" onClick={() => setI((i - 1 + n) % n)} className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 rotate-180 place-items-center rounded-full bg-white/95 shadow"><ArrowRight className="h-5 w-5" /></button>
              <button aria-label="Next" onClick={() => setI((i + 1) % n)} className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 shadow"><ArrowRight className="h-5 w-5" /></button>
            </>
          )}
          <span className="absolute bottom-3 left-3 rounded-full bg-navy/80 px-3 py-1 text-xs text-white">{i + 1} / {n}</span>
        </div>
        {n > 1 && (
          <div className="flex gap-2 overflow-x-auto p-3">
            {media.map((m, j) => (
              <button key={j} aria-label={`Show ${m.kind} ${j + 1}`} onClick={() => setI(j)} className={`grid h-16 w-24 shrink-0 place-items-center overflow-hidden rounded-xl border-2 bg-slate-800 bg-cover bg-center ${j === i ? 'border-saff' : 'border-transparent opacity-70'}`} style={m.kind === 'scene' ? { backgroundImage: m.src } : m.kind === 'image' ? { backgroundImage: `url(${m.src})` } : undefined}>
                {m.kind === 'video' && <Video className="h-6 w-6 text-white" />}
              </button>
            ))}
          </div>
        )}
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold">{p.title}</h2>
              <p className="mt-1 flex items-center gap-1 text-slate-500"><MapPin className="h-4 w-4 text-saff" />{p.locality}, Jaipur</p>
            </div>
            <p className="text-3xl font-extrabold text-saff">{inr(p.rent)}<span className="text-sm font-medium text-slate-500"> /month</span></p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-slate-50 p-3">
                <p className="text-xs font-semibold uppercase text-slate-400">{k}</p>
                <p className="font-bold">{v}</p>
              </div>
            ))}
          </div>
          {p.description && (
            <div className="mt-6">
              <h3 className="font-bold">About this property</h3>
              <p className="mt-1 whitespace-pre-line text-slate-600">{p.description}</p>
            </div>
          )}
          <div className="mt-6 rounded-2xl bg-orange-50 p-5">
            {p.ownerPhone ? (
              <>
                <p className="font-bold">Owner: {p.ownerName}</p>
                <a href={`tel:${p.ownerPhone}`} className="mt-2 inline-flex items-center gap-2 rounded-full bg-saff px-6 py-2.5 font-bold text-white"><Phone className="h-4 w-4" />{p.ownerPhone}</a>
              </>
            ) : (
              <p className="text-sm text-orange-800">Sample property for design preview. Photos shown are illustrations and owner contact is not available.</p>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
