import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Rent', to: '/#featured' },
  { label: 'PG', to: '/#explore' },
  { label: 'Commercial', to: '/#explore' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/#why' },
  { label: 'Blog', to: '/#blog' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { key } = useLocation();

  useEffect(() => setOpen(false), [key]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav className="hidden gap-7 text-sm font-medium lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.label} to={l.to} className="border-b-2 border-transparent py-1 transition hover:border-saff hover:text-saff">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Link to="/list-property" className="rounded-full bg-saff px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-orange-600">
            List Your Property
          </Link>
        </div>
        <button className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-2 shadow-lg lg:hidden">
          {LINKS.map((l) => (
            <Link key={l.label} to={l.to} className="block border-b border-slate-50 py-3 font-medium">
              {l.label}
            </Link>
          ))}
          <Link to="/list-property" className="mt-4 block rounded-full bg-saff py-2.5 text-center font-semibold text-white">
            List Your Property
          </Link>
        </div>
      )}
    </header>
  );
}
