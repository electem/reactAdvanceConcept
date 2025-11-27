// src/components/UpdateUserForm.tsx
import { useUserStore } from "../store/useUserStore";
import { useState, useEffect } from "react";

export default function UpdateUserForm() {
  const user = useUserStore((state) => state.user);
  const updateUser = useUserStore((state) => state.updateUser);

  const [name, setName] = useState("");

  // Set initial name when user loads
  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  if (!user) return null;

  const handleUpdate = () => {
    updateUser({ name });
  };

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
