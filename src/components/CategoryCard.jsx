import { ArrowRight, Building2, Home, KeyRound, Users, ShieldCheck, BedDouble } from 'lucide-react';
import Pic from './Pic.jsx';

const ICONS = { Flat: Building2, House: Home, Room: BedDouble, PG: Users, Villa: ShieldCheck, Commercial: KeyRound };

export default function CategoryCard({ category, onExplore }) {
  const Icon = ICONS[category.type] || Home;
  return (
    <article className="card group relative h-56 overflow-hidden rounded-3xl bg-white shadow-md">
      <Pic a={category.colors[0]} b={category.colors[1]} k={category.seed} className="absolute inset-0" label={category.title} />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
      <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-white text-saff shadow">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-white">
        <h3 className="text-lg font-bold">{category.title}</h3>
        <button onClick={() => onExplore(category.type)} className="flex items-center gap-1 rounded-full bg-saff px-4 py-1.5 text-sm font-semibold hover:bg-orange-600">
          Explore <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
