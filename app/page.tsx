"use client";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Counter</h1>
      <div>Count : {count}</div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  );
}
