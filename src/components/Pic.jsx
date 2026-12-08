import { scene } from '../lib/scenes.js';

/** Illustrated scene used where no real photo exists (sample data, categories, blog). */
export default function Pic({ a, b, k = 0, className = '', label = 'Illustrated property' }) {
  return <div className={`img-zoom ${className}`} role="img" aria-label={label} style={{ backgroundImage: scene(a, b, k) }} />;
}
