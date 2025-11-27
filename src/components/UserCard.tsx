// src/components/UserCard.tsx
import { useUserStore } from "../store/useUserStore";

export default function UserCard() {
  const user = useUserStore((state) => state.user);
  const loading = useUserStore((state) => state.loading);
  const fetchUser = useUserStore((state) => state.fetchUser);

  return (
    <div>
      <button onClick={fetchUser}>Load User</button>

      {loading && <p>Loading...</p>}

      {user && (
        <>
          <h2>{user.name}</h2>
          <p>Role: {user.role}</p>
        </>
      )}
    </div>
  );
}
