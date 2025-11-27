// src/components/UserSettings.tsx
import { useUserStore } from "../store/useUserStore";

export default function UserSettings() {
  const settings = useUserStore((state) => state.user?.settings);
  const updateSettings = useUserStore((state) => state.updateSettings);

  if (!settings) return null;

  return (
    <div>
      <h3>User Settings</h3>

      <label>
        <input
          type="checkbox"
          checked={settings.notifications}
          onChange={(e) => updateSettings({ notifications: e.target.checked })}
        />
        Notifications
      </label>

      <button onClick={() => updateSettings({ theme: "dark" })}>
        Dark Mode
      </button>
    </div>
  );
}
