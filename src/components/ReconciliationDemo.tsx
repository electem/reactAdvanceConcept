// src/components/ReconciliationDemo.tsx
import { useState } from "react";

export default function ReconciliationDemo() {
  const [tab, setTab] = useState("a");

  return (
    <div>
      <button onClick={() => setTab("a")}>Tab A</button>
      <button onClick={() => setTab("b")}>Tab B</button>

      {/* Fiber will reuse component because key is same */}
      <ComponentWithState key="same" label={tab} />

      {/* Fiber will remount because key changes */}
      <ComponentWithState key={tab} label={tab} />
    </div>
  );
}

function ComponentWithState({ label }: { label: string }) {
  const [count, setCount] = useState(0);

  return (
    <p onClick={() => setCount(count + 1)}>
      {label} – Count: {count}
    </p>
  );
}
