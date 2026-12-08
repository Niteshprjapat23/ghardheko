import { Link } from 'react-router-dom';
import { Compass, Eye, Heart, Home, Key, Layers, Mail, MapPin, Phone, Search, ShieldCheck, Smile, Target, Zap } from 'lucide-react';
import Pic from '../components/Pic.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import usePageMeta from '../lib/usePageMeta.js';
import { ABOUT_LOCATIONS } from '../lib/data.js';

const Eyebrow = ({ children }) => <p className="mb-3 text-sm font-bold tracking-widest text-saff">{children}</p>;
const Rule = () => <div className="mb-6 mt-3 h-1 w-14 rounded bg-saff" />;

const WHY = [
  [Search, 'Easy Property Search', 'Find rental properties easily using location, budget, and property filters.'],
  [Layers, 'Wide Property Choices', 'Explore flats, rooms, PGs, houses, villas, and commercial spaces.'],
  [Phone, 'Direct Owner Connection', 'Make it easier for tenants to connect with property owners.'],
  [Smile, 'User-Friendly Experience', 'Enjoy a simple and convenient property discovery experience.'],
  [Compass, 'Location-Based Discovery', 'Explore rental properties in your preferred neighbourhood.'],
  [Key, 'Owner-Friendly Platform', 'Give property owners a convenient way to showcase their properties.']
];
const VALUES = [
  [ShieldCheck, 'Trust', 'Building transparent relationships between tenants and property owners.'],
  [Zap, 'Simplicity', 'Making property discovery easy for everyone.'],
  [Layers, 'Innovation', 'Using technology to improve the rental experience.'],
  [Heart, 'Customer First', 'Keeping user convenience at the centre of everything.']
];
const STEPS = [
  [Search, 'Search', 'Explore properties based on your location and budget.'],
  [Layers, 'Compare', 'Check property photos, details, rent, and amenities.'],
  [Phone, 'Connect', 'Contact the property owner to discuss the property.'],
  [Home, 'Find Your Home', 'Visit the property and proceed with the rental process.']
];

export default function About() {
  usePageMeta('About Us – GharDekho | Rental Properties in Jaipur', 'Learn about GharDekho, a rental property platform connecting tenants and owners, starting in Jaipur, Rajasthan.');
  return (
    <>
      <section className="bg-gradient-to-br from-orange-50 to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Eyebrow>ABOUT GHARDEKHO</Eyebrow>
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">Making Every House Feel Like <span className="text-saff">Home</span></h1>
            <p className="mt-5 text-lg text-slate-600">At GharDekho, we believe finding a home should be simple, transparent, and stress-free. We connect tenants and property owners through an easy-to-use rental property platform.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/#featured" className="rounded-full bg-saff px-8 py-3.5 font-bold text-white shadow transition hover:bg-orange-600">Explore Properties</Link>
              <Link to="/about#connect" className="rounded-full border-2 border-navy px-8 py-3.5 font-bold transition hover:bg-navy hover:text-white">Contact Us</Link>
            </div>
          </div>
          <div className="relative">
            <Pic a="#ffd9b0" b="#bfe3f5" k={1} className="h-72 rounded-[2rem] shadow-2xl md:h-[28rem]" label="Illustrated apartment buildings" />
            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-xl sm:flex">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-saff"><MapPin className="h-5 w-5" /></span>
              <span className="text-sm"><b className="block">Starting in Jaipur</b><span className="text-slate-500">Rajasthan, India</span></span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:grid-cols-2">
        <div>
          <Eyebrow>OUR STORY</Eyebrow>
          <h2 className="text-3xl font-extrabold md:text-4xl">Who We Are</h2>
          <Rule />
          <div className="space-y-4 text-slate-600">
            <p>GharDekho is a modern real estate rental platform designed to simplify the way people find and rent properties.</p>
            <p>Whether you are a student searching for a room, a working professional looking for a flat, or a family searching for a comfortable home, GharDekho helps you explore suitable rental options in one convenient place.</p>
            <p>We also help property owners showcase their properties and connect with potential tenants.</p>
          </div>
        </div>
        <Pic a="#cfe8ff" b="#ffe3c2" k={2} className="h-72 rounded-[2rem] shadow-xl md:h-96" label="Illustrated residential area" />
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 md:grid-cols-2">
        <Pic a="#d6f0e2" b="#ffe1c6" k={0} className="h-72 rounded-[2rem] shadow-xl md:h-96" label="Illustrated neighbourhood" />
        <div>
          <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-saff"><Target className="h-7 w-7" /></div>
          <h2 className="text-3xl font-extrabold md:text-4xl">Our Mission</h2>
          <Rule />
          <div className="space-y-4 text-slate-600">
            <p>Our mission is to make property discovery simple, accessible, and transparent for everyone.</p>
            <p>We aim to connect property owners and tenants through technology while providing a convenient and user-friendly rental experience.</p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden text-white" style={{ background: 'linear-gradient(135deg,#0B1F3A,#16345f)' }}>
        <Pic a="#16345f" b="#F97316" k={2} className="absolute inset-0 opacity-20" label="" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-saff"><Eye className="h-7 w-7" /></span>
          <h2 className="mt-5 text-3xl font-extrabold md:text-4xl">Our Vision</h2>
          <p className="mt-6 text-xl leading-relaxed text-slate-100 md:text-2xl">To become a trusted destination for property rentals across India, helping millions of people find the right place to live and helping property owners connect with genuine tenants.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <SectionHeading title="Why Choose GharDekho?" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(([Icon, t, d]) => (
            <div key={t} className="card rounded-3xl border border-slate-100 bg-white p-7 shadow-md">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-saff"><Icon className="h-7 w-7" /></div>
              <h3 className="mt-5 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading title="What We Believe In" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([Icon, t, d]) => (
              <div key={t} className="card group rounded-3xl bg-white p-7 text-center shadow-md">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-navy text-white transition duration-300 group-hover:scale-110 group-hover:bg-saff"><Icon className="h-7 w-7" /></div>
                <h3 className="mt-5 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm text-slate-500">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading title="Finding Your Home Is Easy" />
        <ol className="relative flex flex-col gap-10 md:flex-row md:gap-6">
          <span className="absolute left-[12%] right-[12%] top-8 hidden h-0.5 bg-orange-200 md:block" />
          <span className="absolute bottom-0 left-8 top-0 w-0.5 bg-orange-200 md:hidden" />
          {STEPS.map(([Icon, t, d], n) => (
            <li key={t} className="relative flex flex-1 gap-5 md:flex-col md:items-center md:gap-0 md:text-center">
              <span className="relative z-10 grid h-16 w-16 shrink-0 place-items-center rounded-full bg-saff text-white shadow-lg ring-8 ring-white"><Icon className="h-7 w-7" /></span>
              <div className="md:mt-5">
                <span className="text-xs font-bold text-saff">STEP {n + 1}</span>
                <h3 className="text-lg font-bold">{t}</h3>
                <p className="mt-1 text-sm text-slate-500">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading title="Starting in Jaipur, Growing Across India" subtitle="GharDekho is beginning its journey in Jaipur, Rajasthan. We aim to make property discovery easier across Jaipur’s popular residential locations and gradually expand to more cities across India." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_LOCATIONS.map((l) => (
              <article key={l.name} className="card relative h-44 overflow-hidden rounded-3xl">
                <Pic a={l.colors[0]} b={l.colors[1]} k={l.seed} className="absolute inset-0" label={l.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-transparent" />
                <div className="absolute bottom-4 left-5 text-white">
                  <h3 className="text-xl font-bold">{l.name}</h3>
                  <p className="flex items-center gap-1 text-sm text-orange-200"><MapPin className="h-3.5 w-3.5" />Jaipur focus area</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden text-white">
        <Pic a="#F97316" b="#0B1F3A" k={1} className="absolute inset-0" label="" />
        <div className="absolute inset-0 bg-navy/80" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center">
          <h2 className="text-3xl font-extrabold md:text-5xl">Your Next Home Is Just a Search Away</h2>
          <p className="mt-4 text-lg text-slate-200">Start exploring rental properties with GharDekho and take one step closer to finding your perfect home.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/#featured" className="rounded-full bg-saff px-8 py-3.5 font-bold transition hover:bg-orange-600">Explore Properties</Link>
            <Link to="/list-property" className="rounded-full border-2 border-white px-8 py-3.5 font-bold transition hover:bg-white hover:text-navy">List Your Property</Link>
          </div>
        </div>
      </section>

      <section id="connect" className="mx-auto max-w-4xl px-4 py-20 text-center">
        <SectionHeading title="Let’s Connect" />
        <div className="grid gap-5 text-left sm:grid-cols-3">
          {[[Home, 'Brand', 'GharDekho'], [MapPin, 'Location', 'Jaipur, Rajasthan, India'], [Mail, 'Email', 'support@ghardekho.in']].map(([Icon, t, d]) => (
            <div key={t} className="rounded-3xl border border-slate-100 p-6 shadow-md">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-50 text-saff"><Icon className="h-5 w-5" /></span>
              <p className="mt-4 text-xs font-semibold uppercase text-slate-400">{t}</p>
              {t === 'Email' ? <a href="mailto:support@ghardekho.in" className="break-all font-semibold hover:text-saff">{d}</a> : <p className="font-semibold">{d}</p>}
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center gap-3">
          {[['Instagram', 'ig'], ['Facebook', 'f'], ['LinkedIn', 'in']].map(([n, s]) => (
            <span key={n} role="img" aria-label={`${n} (link not set up yet)`} title={`${n} – link coming soon`} className="grid h-11 w-11 cursor-not-allowed place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-400">{s}</span>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-400">Social profiles will be linked once they are set up.</p>
      </section>
    </>
  );
}
