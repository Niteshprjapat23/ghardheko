import { ChevronDown, MapPin, Search } from 'lucide-react';
import Pic from '../Pic.jsx';
import { BUDGETS, TYPES } from '../../lib/data.js';

function Select({ label, value, onChange, options }) {
  return (
    <label className="block text-left">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</span>
      <span className="relative block">
        <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full cursor-pointer appearance-none bg-transparent py-1 pr-6 font-semibold text-navy focus:outline-none">
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-0 top-2 h-4 w-4 text-slate-400" />
      </span>
    </label>
  );
}

const QUICK = [['Flats in Jaipur', 'Flat'], ['Rooms in Jaipur', 'Room'], ['PG in Jaipur', 'PG'], ['Houses for Rent', 'House']];

export default function Hero({ query, setQuery, onSearch }) {
  return (
    <section id="home" className="relative overflow-hidden text-white" style={{ background: 'linear-gradient(135deg,#0B1F3A 0%,#16345f 100%)' }}>
      <Pic a="#16345f" b="#F97316" k={1} className="absolute inset-0 opacity-30" label="" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-16 md:pb-36 md:pt-24">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm">
          <MapPin className="h-4 w-4 text-saff" />Now live in Jaipur, Rajasthan
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">Find Your Perfect Home with <span className="text-saff">GharDekho</span></h1>
        <p className="mt-5 max-w-xl text-lg text-slate-200">Discover verified rental properties, rooms, PGs and homes in your favourite location.</p>
        <form onSubmit={(e) => { e.preventDefault(); onSearch(); }} className="mt-9 grid max-w-4xl items-center gap-3 rounded-3xl bg-white p-3 text-navy shadow-2xl md:grid-cols-[1fr_1fr_1fr_auto] md:gap-6 md:rounded-full md:p-2 md:pl-7">
          <Select label="Location" value={query.location} onChange={(v) => setQuery({ ...query, location: v })} options={['Jaipur', 'Jodhpur (coming soon)', 'Udaipur (coming soon)']} />
          <Select label="Property type" value={query.type} onChange={(v) => setQuery({ ...query, type: v })} options={TYPES} />
          <Select label="Budget" value={query.budget} onChange={(v) => setQuery({ ...query, budget: v })} options={BUDGETS.map((b) => b.label)} />
          <button className="flex items-center justify-center gap-2 rounded-2xl bg-saff px-8 py-4 font-bold text-white transition hover:bg-orange-600 md:rounded-full"><Search className="h-5 w-5" />Search Properties</button>
        </form>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-300">Popular:</span>
          {QUICK.map(([label, type]) => (
            <button key={label} onClick={() => onSearch({ type })} className="rounded-full bg-white/10 px-4 py-1.5 transition hover:bg-saff">{label}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
