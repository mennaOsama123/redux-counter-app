import React from 'react';
import { useSelector } from 'react-redux';
import CounterDisplay from './components/CounterDisplay';
import CounterButtons from './components/CounterButtons';

export default function App() {
  const count = useSelector((state) => state.count);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Redux Counter</h1>
      <CounterDisplay count={count} />
      <CounterButtons />
    </div>
  );
}


