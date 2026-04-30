import { useCallback, useState } from 'react';
import { api, parseApiError } from '../services/api';

export default function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(async (fn) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fn();
      return res.data;
    } catch (e) {
      const parsed = parseApiError(e);
      setError(parsed);
      throw parsed;
    } finally {
      setLoading(false);
    }
  }, []);

  const get = useCallback((url, config) => request(() => api.get(url, config)), [request]);
  const post = useCallback((url, body, config) => request(() => api.post(url, body, config)), [request]);
  const put = useCallback((url, body, config) => request(() => api.put(url, body, config)), [request]);
  const del = useCallback((url, config) => request(() => api.delete(url, config)), [request]);

  return { loading, error, get, post, put, del, clearError: () => setError(null) };
}
