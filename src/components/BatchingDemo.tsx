// src/components/BatchingDemo.tsx
import { useState } from "react";

export default function BatchingDemo() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  };

  return (
    <div>
      <button onClick={handleClick}>+3</button>
      <h3>Count: {count}</h3>
    </div>
  );
}
