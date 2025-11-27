// src/App.tsx
import { Suspense, lazy } from "react";
import UserCard from "./components/UserCard";
import UpdateUserForm from "./components/UpdateUserForm";

const LazyUserInfo = lazy(() => import("./components/LazyUserInfo"));

export default function App() {
  return (
    <div style={{ padding: 30 }}>
      <h1>Zustand Demo App</h1>

      <UserCard />
      <UpdateUserForm />

      <Suspense fallback={<p>Loading Component...</p>}>
        <LazyUserInfo />
      </Suspense>
    </div>
  );
}
