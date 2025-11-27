// src/components/LazyUserInfo.tsx
import { useUserStore } from "../store/useUserStore";

export default function LazyUserInfo() {
  const user = useUserStore((state) => state.user);

  return (
    <div>
      <h2>Lazy Loaded User Info</h2>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}
