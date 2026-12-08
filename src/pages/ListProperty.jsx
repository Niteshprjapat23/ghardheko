import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ImageIcon, Upload, Video } from 'lucide-react';
import MediaZone from '../components/MediaZone.jsx';
import usePageMeta from '../lib/usePageMeta.js';
import { createListing } from '../lib/api.js';
import { rememberMine } from '../lib/storage.js';
import { FURNISHING, TYPES, inr } from '../lib/data.js';

const EMPTY = { type: 'Flat', furnishing: 'Semi-furnished', title: '', locality: '', area: '', rent: '', deposit: '', bedrooms: '2', bathrooms: '1', description: '', ownerName: '', ownerPhone: '', ownerEmail: '', pin: '' };

function Field({ label, className = '', children }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}

function StepTitle({ n, children }) {
  return (
    <h2 className="flex items-center gap-3 text-xl font-extrabold">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-saff text-sm text-white">{n}</span>
      {children}
    </h2>
  );
}

export default function ListProperty() {
  usePageMeta('List Your Property – GharDekho', 'List your flat, house, room, PG or commercial space on GharDekho with photos and a video tour.');
  const [f, setF] = useState(EMPTY);
  const [photos, setPhotos] = useState([]);
  const [videos, setVideos] = useState([]);
  const [errors, setErrors] = useState([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const card = 'rounded-3xl border border-slate-100 bg-white p-6 shadow-md md:p-8';

  const submit = async (e) => {
    e.preventDefault();
    const x = [];
    if (f.title.trim().length < 8) x.push('Add a property title (at least 8 characters)');
    if (!f.locality.trim()) x.push('Enter the locality in Jaipur');
    if (!(Number(f.rent) > 0)) x.push('Enter the monthly rent');
    if (photos.length < 3) x.push('Upload at least 3 photos');
    if (f.ownerName.trim().length < 2) x.push('Enter your name');
    if (!/^[6-9]\d{9}$/.test(f.ownerPhone.replace(/\s/g, ''))) x.push('Enter a valid 10-digit mobile number');
    if (!/^\d{4}$/.test(f.pin)) x.push('Set a 4-digit PIN to remove this listing later');
    setErrors(x);
    if (x.length) return;

    const body = new FormData();
    Object.entries({ ...f, ownerPhone: f.ownerPhone.replace(/\s/g, '') }).forEach(([k, v]) => body.append(k, v));
    photos.forEach((p) => body.append('photos', p.file));
    videos.forEach((v) => body.append('videos', v.file));

    setBusy(true);
    try {
      const { listing } = await createListing(body);
      rememberMine(listing._id);
      setDone(listing);
      window.scrollTo(0, 0);
    } catch (err) {
      setErrors([err.message]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <section className="text-white" style={{ background: 'linear-gradient(135deg,#0B1F3A,#16345f)' }}>
        <div className="mx-auto max-w-5xl px-4 py-14 text-center">
          <p className="text-sm font-bold tracking-widest text-saff">FOR PROPERTY OWNERS</p>
          <h1 className="mt-2 text-3xl font-extrabold md:text-5xl">List Your Property on GharDekho</h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-200">Add details, photos and a video tour of your flat, house, room, PG or commercial space so tenants can see it properly.</p>
        </div>
      </section>

      {done ? (
        <section className="mx-auto max-w-2xl px-4 py-20 text-center">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Check className="h-10 w-10" /></span>
          <h2 className="mt-6 text-3xl font-extrabold">Listing published</h2>
          <p className="mt-3 text-slate-500">“{done.title}” in {done.locality}, Jaipur at {inr(done.rent)}/month is now live under Featured Properties.</p>
          <p className="mt-4 rounded-2xl bg-orange-50 p-4 text-sm text-orange-800">Remember your 4-digit PIN. You will need it to remove this listing once the property is rented. The remove option appears on this browser.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/#featured" className="rounded-full bg-saff px-6 py-3 font-bold text-white transition hover:bg-orange-600">See it on Homepage</Link>
            <button onClick={() => { setDone(null); setF(EMPTY); setPhotos([]); setVideos([]); }} className="rounded-full border-2 border-navy px-6 py-3 font-bold transition hover:bg-navy hover:text-white">List another</button>
          </div>
        </section>
      ) : (
        <form onSubmit={submit} noValidate className="mx-auto max-w-4xl space-y-8 px-4 py-12">
          <section className={card}>
            <StepTitle n={1}>Property details</StepTitle>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Property type"><select className="field" value={f.type} onChange={set('type')}>{TYPES.slice(1).map((t) => <option key={t}>{t}</option>)}</select></Field>
              <Field label="Furnishing"><select className="field" value={f.furnishing} onChange={set('furnishing')}>{FURNISHING.map((t) => <option key={t}>{t}</option>)}</select></Field>
              <Field label="Property title" className="sm:col-span-2"><input className="field" value={f.title} onChange={set('title')} maxLength={120} placeholder="e.g. 2 BHK flat near metro station" /></Field>
              <Field label="Locality (Jaipur)"><input className="field" value={f.locality} onChange={set('locality')} placeholder="e.g. Mansarovar" /></Field>
              <Field label="Area (sq ft)"><input type="number" min="0" className="field" value={f.area} onChange={set('area')} /></Field>
              <Field label="Monthly rent (₹)"><input type="number" min="0" className="field" value={f.rent} onChange={set('rent')} /></Field>
              <Field label="Security deposit (₹)"><input type="number" min="0" className="field" value={f.deposit} onChange={set('deposit')} /></Field>
              <Field label="Bedrooms"><select className="field" value={f.bedrooms} onChange={set('bedrooms')}>{['0', '1', '2', '3', '4', '5'].map((t) => <option key={t}>{t}</option>)}</select></Field>
              <Field label="Bathrooms"><select className="field" value={f.bathrooms} onChange={set('bathrooms')}>{['1', '2', '3', '4'].map((t) => <option key={t}>{t}</option>)}</select></Field>
              <Field label="Description" className="sm:col-span-2"><textarea rows={4} maxLength={2000} className="field" value={f.description} onChange={set('description')} placeholder="Floor, facing, parking, nearby places, rules for tenants..." /></Field>
            </div>
          </section>

          <section className={card}>
            <StepTitle n={2}>Photos &amp; video</StepTitle>
            <p className="mt-2 text-sm text-slate-500">The first photo becomes the cover. Bright, landscape photos of every room work best.</p>
            <div className="mt-6 space-y-8">
              <MediaZone kind="image" items={photos} setItems={setPhotos} max={10} maxMB={5} accept="image/*" Icon={ImageIcon} label={`Add photos (${photos.length}/10)`} hint="Drag & drop or click. JPG, PNG or WebP, up to 5 MB each. Minimum 3." />
              <MediaZone kind="video" items={videos} setItems={setVideos} max={2} maxMB={50} accept="video/*" Icon={Video} label={`Add video tour (${videos.length}/2)`} hint="Optional. MP4 or WebM, up to 50 MB each." />
            </div>
          </section>

          <section className={card}>
            <StepTitle n={3}>Contact details</StepTitle>
            <p className="mt-2 text-sm text-slate-500">Your name and mobile number are shown to tenants on the listing. Your email stays private.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Your name"><input className="field" value={f.ownerName} onChange={set('ownerName')} autoComplete="name" /></Field>
              <Field label="Mobile number"><input type="tel" className="field" value={f.ownerPhone} onChange={set('ownerPhone')} placeholder="10-digit number" autoComplete="tel" /></Field>
              <Field label="Email (optional)" className="sm:col-span-2"><input type="email" className="field" value={f.ownerEmail} onChange={set('ownerEmail')} autoComplete="email" /></Field>
              <Field label="Remove PIN (4 digits)" className="sm:col-span-2"><input type="password" inputMode="numeric" maxLength={4} className="field" value={f.pin} onChange={set('pin')} placeholder="You will need this PIN to remove the listing later" autoComplete="off" /></Field>
            </div>
          </section>

          {errors.length > 0 && (
            <div role="alert" className="rounded-2xl bg-red-50 p-5 text-sm text-red-700">
              <b>Please fix the following:</b>
              <ul className="ml-5 mt-2 list-disc">{errors.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          )}
          <div className="text-center">
            <button disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-saff px-10 py-4 font-bold text-white shadow-lg transition hover:bg-orange-600 disabled:opacity-60">
              <Upload className="h-5 w-5" />{busy ? 'Uploading…' : 'Submit Listing'}
            </button>
          </div>
        </form>
      )}
    </>
  );
}
