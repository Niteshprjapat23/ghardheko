import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import Logo from './Logo.jsx';

const QUICK = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Services', '/#why'],
  ['Blog', '/#blog'],
  ['Contact Us', '/about#connect']
];
const CATS = ['Flats', 'Rooms', 'PG', 'Houses', 'Commercial Properties'];

export default function Footer() {
  return (
    <footer className="bg-navy pb-8 pt-16 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm">GharDekho connects tenants and property owners across Jaipur for flats, rooms, PGs, houses and commercial spaces.</p>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {QUICK.map(([label, to]) => (
              <li key={label}>
                <Link to={to} className="transition hover:text-saff">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Property Categories</h4>
          <ul className="space-y-2 text-sm">
            {CATS.map((c) => (
              <li key={c}>
                <Link to="/#explore" className="transition hover:text-saff">{c}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Contact</h4>
          <p className="flex items-center gap-2 text-sm"><Mail className="h-4 w-4 text-saff" />support@ghardekho.in</p>
          <p className="mt-2 flex items-center gap-2 text-sm"><MapPin className="h-4 w-4 text-saff" />Jaipur, Rajasthan, India</p>
          <div className="mt-5 flex gap-3">
            {['f', 'in', 'X', 'ig'].map((s) => (
              <span key={s} title="Link coming soon" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-bold">{s}</span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-12 border-t border-white/10 pt-6 text-center text-sm">© 2026 GharDekho. All Rights Reserved.</p>
    </footer>
  );
}
