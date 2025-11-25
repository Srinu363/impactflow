import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

/* ---------------------------------------
   useApi (GET requests)
---------------------------------------- */
export function useApi(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get(url, options);
      setData(response.data);
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Something went wrong';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}

/* ---------------------------------------
   useMutation (POST, PUT, PATCH, DELETE)
---------------------------------------- */
export function useMutation(method = 'post') {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const mutate = useCallback(
    async (url, data = null) => {
      try {
        setLoading(true);
        setError(null);

        // Ensure method exists in api client
        if (typeof api[method] !== 'function') {
          throw new Error(`API method "${method}" is not supported.`);
        }

        const response = await api[method](url, data);
        return response?.data;
      } catch (err) {
        const message = err.response?.data?.message || err.message;
        setError(message);
        throw err; // rethrow to allow calling components to catch
      } finally {
        setLoading(false);
      }
    },
    [method]
  );

  return {
    mutate,
    loading,
    error,
  };
}
