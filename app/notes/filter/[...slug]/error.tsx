"use client";
import React from "react";

type Props = {
  error: Error;
  reset?: () => void;
};

export default function FilterError({ error, reset }: Props) {
  return (
    <div style={{ padding: 16 }}>
      <h2>Something went wrong</h2>
      <pre style={{ whiteSpace: "pre-wrap", color: "#b91c1c" }}>{String(error?.message)}</pre>
      <button onClick={() => reset && reset()} style={{ marginTop: 8 }}>
        Try again
      </button>
    </div>
  );
}
