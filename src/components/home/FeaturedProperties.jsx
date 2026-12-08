import SectionHeading from '../SectionHeading.jsx';
import PropertyCard from '../PropertyCard.jsx';

export default function FeaturedProperties({ list, isDefault, loading, apiError, onReset, onRemoved }) {
  const subtitle = isDefault
    ? 'Hand-picked sample listings and new listings from owners across Jaipur.'
    : `${list.length} ${list.length === 1 ? 'property matches' : 'properties match'} your search.`;
  return (
    <section id="featured" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading title="Featured Properties in Jaipur" subtitle={subtitle} />
        {apiError && (
          <p className="mx-auto mb-6 max-w-2xl rounded-2xl bg-orange-50 p-4 text-center text-sm text-orange-800" role="status">
            Owner listings could not be loaded right now, so only sample properties are shown.
          </p>
        )}
        {loading && <p className="mb-6 text-center text-sm text-slate-500" role="status">Loading latest listings…</p>}
        {list.length ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <PropertyCard key={p._id} p={p} onRemoved={onRemoved} />)}
          </div>
        ) : (
          <div className="rounded-3xl bg-white py-16 text-center">
            <p className="text-lg font-bold">No properties match these filters</p>
            <p className="mt-1 text-slate-500">Try a different type or budget.</p>
          </div>
        )}
        <div className="mt-12 text-center">
          <button onClick={onReset} className="rounded-full border-2 border-navy px-8 py-3 font-bold transition hover:bg-navy hover:text-white">
            {isDefault ? 'View All Properties' : 'Clear Filters & View All'}
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-slate-400">Sample properties are for design preview. “Verified” badges on them are demo labels only.</p>
      </div>
    </section>
  );
}
