import { Link } from 'react-router-dom';
import usePageMeta from '../lib/usePageMeta.js';

export default function NotFound() {
  usePageMeta('Page not found – GharDekho', 'This page could not be found.');
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-bold tracking-widest text-saff">404</p>
      <h1 className="mt-2 text-4xl font-extrabold">Page not found</h1>
      <p className="mt-3 text-slate-500">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-saff px-8 py-3 font-bold text-white hover:bg-orange-600">Back to Home</Link>
    </section>
  );
}
