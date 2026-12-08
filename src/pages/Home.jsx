import { useState } from 'react';
import Hero from '../components/home/Hero.jsx';
import FeaturedProperties from '../components/home/FeaturedProperties.jsx';
import { BlogPreview, HowItWorks, Newsletter, OwnerCta, PopularLocations, Testimonials, WhyChoose } from '../components/home/Sections.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import useListings from '../hooks/useListings.js';
import usePageMeta from '../lib/usePageMeta.js';
import { BUDGETS, CATEGORIES, HOME_LOCATIONS, SAMPLE_PROPERTIES } from '../lib/data.js';

const DEFAULT_QUERY = { location: 'Jaipur', type: 'All types', budget: 'Any budget' };

export default function Home() {
  usePageMeta('GharDekho – Find Your Perfect Rental Home in Jaipur', 'Discover rental flats, rooms, PGs and homes in Jaipur with GharDekho.');
  const { items, loading, error, removeLocal } = useListings();
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [applied, setApplied] = useState(null);

  const scrollToResults = () => setTimeout(() => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' }), 50);

  // overrides: { type } from quick suggestions / categories, { locality } from location cards
  const search = (overrides = {}) => {
    const next = { ...query, ...overrides };
    setQuery({ ...query, type: next.type });
    setApplied(next);
    scrollToResults();
  };

  const reset = () => {
    setApplied(null);
    setQuery(DEFAULT_QUERY);
  };

  let list;
  if (applied) {
    const b = BUDGETS.find((x) => x.label === applied.budget) || BUDGETS[0];
    list = [...items, ...SAMPLE_PROPERTIES].filter(
      (p) => (applied.type === 'All types' || p.type === applied.type) && p.rent >= b.min && p.rent < b.max && (!applied.locality || p.locality === applied.locality)
    );
  } else {
    list = [...items, ...SAMPLE_PROPERTIES.slice(0, 6)];
  }

  return (
    <>
      <Hero query={query} setQuery={setQuery} onSearch={search} />
      <section id="explore" className="relative mx-auto -mt-10 max-w-7xl px-4 pb-6 pt-20">
        <SectionHeading title="Explore Properties" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => <CategoryCard key={c.title} category={c} onExplore={(type) => search({ type })} />)}
        </div>
      </section>
      <FeaturedProperties list={list} isDefault={!applied} loading={loading} apiError={error} onReset={reset} onRemoved={removeLocal} />
      <WhyChoose />
      <HowItWorks />
      <PopularLocations locations={HOME_LOCATIONS} onExplore={(locality) => search({ locality })} />
      <OwnerCta />
      <Testimonials />
      <BlogPreview />
      <Newsletter />
    </>
  );
}
