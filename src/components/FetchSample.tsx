// src/components/FetchSample.tsx
import { useFetch } from "../hooks/useFetch";

export default function FetchSample() {
  const { data, loading } = useFetch<string>(async () => {
    return await new Promise((resolve) =>
      setTimeout(() => resolve("Hello from API"), 500)
    );
  });

  return <p>{loading ? "Loading..." : data}</p>;
}
