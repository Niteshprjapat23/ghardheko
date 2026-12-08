import { Link } from 'react-router-dom';
import { Home, MapPin } from 'lucide-react';

export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`flex items-center gap-2 text-xl font-extrabold ${light ? 'text-white' : 'text-navy'}`} aria-label="GharDekho home">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-saff text-white">
        <Home className="h-5 w-5" aria-hidden="true" />
        <span className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full border-2 border-white bg-navy">
          <MapPin className="h-2 w-2" aria-hidden="true" />
        </span>
      </span>
      <span>
        Ghar<span className="-ml-1.5 text-saff">Dekho</span>
      </span>
    </Link>
  );
}
