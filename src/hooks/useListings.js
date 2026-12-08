import { useCallback, useEffect, useState } from 'react';
import { fetchListings } from '../lib/api';

export default function useListings() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await fetchListings();
      setItems(data.listings || []);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const removeLocal = (id) => setItems((list) => list.filter((x) => x._id !== id));
  return { items, loading, error, reload: load, removeLocal };
}
