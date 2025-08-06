import React from 'react';

export default function CounterDisplay({ count }) {
  return (
    <h2 className="text-2xl font-semibold mb-4">
      Count: {count}
    </h2>
  );
}
