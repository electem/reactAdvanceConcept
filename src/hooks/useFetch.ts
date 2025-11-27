// src/hooks/useFetch.ts
import { useState, useEffect } from "react";

export function useFetch<T>(callback: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    callback().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  return { data, loading };
}
