import React from 'react';
import { useDispatch } from 'react-redux';
import { increment, decrement } from '../redux/actions';

export default function CounterButtons() {
  const dispatch = useDispatch();

  return (
    <div>
      <button
        className="bg-green-500 text-white px-4 py-2 rounded mr-2"
        onClick={() => dispatch(increment())}
      >
        Increment
      </button>
      <button
        className="bg-red-500 text-white px-4 py-2 rounded"
        onClick={() => dispatch(decrement())}
      >
        Decrement
      </button>
    </div>
  );
}
