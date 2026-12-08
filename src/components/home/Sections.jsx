import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Key, Mail, Phone, Search, ShieldCheck, SlidersHorizontal, Star, Upload, Users } from 'lucide-react';
import SectionHeading from '../SectionHeading.jsx';
import Pic from '../Pic.jsx';
import { subscribe } from '../../lib/api.js';

export function WhyChoose() {
  const items = [
    [ShieldCheck, 'Verified Listings', 'Find genuine property listings.'],
    [Phone, 'Direct Owner Contact', 'Connect with property owners easily.'],
    [SlidersHorizontal, 'Easy Property Search', 'Find your dream home with smart filters.'],
    [Users, 'Trusted Platform', 'Enjoy a simple and transparent rental experience.']
  ];
  return (
    <section id="why" className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading title="Why Choose GharDekho?" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([Icon, t, d]) => (
          <div key={t} className="card rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-md">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-orange-50 text-saff"><Icon className="h-8 w-8" /></div>
            <h3 className="mt-5 text-lg font-bold">{t}</h3>
            <p className="mt-2 text-sm text-slate-500">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  const [tab, setTab] = useState(0);
  const steps = [
    [[Search, 'Search Properties'], [Home, 'Explore Property Details'], [Phone, 'Contact Owner']],
    [[Key, 'Register Your Account'], [Upload, 'Upload Property Photos and Details'], [Users, 'Connect with Tenants']]
  ];
  return (
    <section className="bg-navy py-20 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-extrabold md:text-4xl">How It Works</h2>
        <div className="mx-auto mt-8 flex w-fit rounded-full bg-white/10 p-1">
          {['For Tenants', 'For Property Owners'].map((l, i) => (
            <button key={l} onClick={() => setTab(i)} className={`rounded-full px-6 py-2.5 font-semibold transition ${tab === i ? 'bg-saff' : 'text-slate-300'}`}>{l}</button>
          ))}
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps[tab].map(([Icon, t], n) => (
            <div key={t} className="text-center">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-saff shadow-lg ring-8 ring-white/10"><Icon className="h-9 w-9" /></div>
              <span className="mt-4 block text-sm font-bold text-saff">STEP {n + 1}</span>
              <h3 className="mt-1 text-xl font-bold">{t}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PopularLocations({ locations, onExplore }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading title="Explore Popular Locations in Jaipur" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((l) => (
          <article key={l.name} className="card relative h-48 overflow-hidden rounded-3xl">
            <Pic a={l.colors[0]} b={l.colors[1]} k={l.seed} className="absolute inset-0" label={l.name} />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <h3 className="text-xl font-bold">{l.name}</h3>
              <button onClick={() => onExplore(l.name)} className="mt-1 flex items-center gap-1 text-sm font-semibold text-orange-300 hover:text-white">
                Explore Properties <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function OwnerCta() {
  return (
    <section className="px-4 py-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] text-white">
        <Pic a="#F97316" b="#0B1F3A" k={2} className="absolute inset-0" label="" />
        <div className="absolute inset-0 bg-navy/75" />
        <div className="relative max-w-2xl p-10 md:p-16">
          <h2 className="text-3xl font-extrabold md:text-5xl">Have a Property to Rent?</h2>
          <p className="mt-4 text-lg text-slate-200">List your property on GharDekho and connect with people searching for their perfect home.</p>
          <Link to="/list-property" className="mt-8 inline-block rounded-full bg-saff px-8 py-4 font-bold shadow-lg transition hover:bg-orange-600">List Your Property</Link>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const items = [
    ['Aarav Sharma', 'Tenant (demo)', 'Searching by budget and area made finding a flat in Mansarovar quick and stress-free.', '#F97316'],
    ['Neha Gupta', 'Property Owner (demo)', 'Listing was simple, and I could talk to interested tenants directly without a middleman.', '#0B1F3A'],
    ['Rohit Meena', 'Student (demo)', 'The PG filters helped me shortlist places near my college within one evening.', '#2f6b4a']
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading title="What Our Users Say" subtitle="Fictional demo testimonials for design preview, not real customer reviews." />
      <div className="grid gap-6 md:grid-cols-3">
        {items.map(([n, r, t, c]) => (
          <figure key={n} className="card rounded-3xl border border-slate-100 bg-white p-7 shadow-md">
            <div className="flex gap-0.5 text-saff">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-5 w-5" fill="currentColor" />)}</div>
            <blockquote className="mt-4 text-slate-600">“{t}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full font-bold text-white" style={{ background: c }}>{n[0]}</span>
              <span><b className="block">{n}</b><span className="text-sm text-slate-500">{r}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function BlogPreview() {
  const posts = [
    ['How to Find the Perfect Rental Home in Jaipur', 'Start with your budget, commute and must-have amenities, then shortlist areas that fit.', ['#ffd9b0', '#bfe3f5']],
    ['Things to Check Before Renting a Flat', 'From water supply and agreement terms to deposits and society rules: a quick checklist.', ['#cfe8ff', '#ffe3c2']],
    ['Best Residential Areas in Jaipur', 'Compare popular neighbourhoods for connectivity, schools, markets and rent ranges.', ['#d6f0e2', '#ffe1c6']]
  ];
  return (
    <section id="blog" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading title="Latest From Our Blog" />
        <div className="grid gap-7 md:grid-cols-3">
          {posts.map(([t, d, c], i) => (
            <article key={t} className="card overflow-hidden rounded-3xl bg-white shadow-md">
              <div className="relative h-44 overflow-hidden"><Pic a={c[0]} b={c[1]} k={i + 3} className="absolute inset-0" label={t} /></div>
              <div className="p-6">
                <h3 className="text-lg font-bold leading-snug">{t}</h3>
                <p className="mt-2 text-sm text-slate-500">{d}</p>
                <Link to="/#blog" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-saff">Read More <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle'); // idle | busy | done
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setState('busy');
    setError('');
    try {
      await subscribe(email);
      setState('done');
    } catch (err) {
      setError(err.message);
      setState('idle');
    }
  };

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-saff"><Mail className="h-7 w-7" /></div>
        <h2 className="mt-5 text-3xl font-extrabold md:text-4xl">Stay Updated with GharDekho</h2>
        <p className="mt-3 text-slate-500">Get the latest rental properties and real estate updates directly in your inbox.</p>
        {state === 'done' ? (
          <p className="mt-8 rounded-2xl bg-emerald-50 py-4 font-semibold text-emerald-700" role="status">Thanks! You’re on the list.</p>
        ) : (
          <form onSubmit={submit} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" aria-label="Email address" className="flex-1 rounded-full border border-slate-200 px-6 py-3.5 focus:outline-none focus:ring-2 focus:ring-saff" />
            <button disabled={state === 'busy'} className="rounded-full bg-saff px-8 py-3.5 font-bold text-white transition hover:bg-orange-600 disabled:opacity-60">{state === 'busy' ? 'Subscribing…' : 'Subscribe'}</button>
          </form>
        )}
        {error && <p className="mt-3 text-sm text-red-600" role="alert">{error}</p>}
      </div>
    </section>
  );
}
