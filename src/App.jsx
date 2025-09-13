import React from 'react';
import { useCounterStore } from './store/store';

// Basic Zustand counter app
const App = () => {
  // Access state and actions from the store
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Zustand Counter Example</h1>
      <p className="text-xl mb-4">Count: <span className="font-mono text-2xl text-blue-800">{count}</span></p>
      <div className="space-x-4 mb-6">
        <button onClick={increment} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">Increment</button>
        <button onClick={decrement} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">Decrement</button>
        <button onClick={reset} className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 transition">Reset</button>
      </div>
      <p className="mt-8 text-gray-500 text-center">
        This demonstrates a basic Zustand store with state and actions.<br />
        All components using <code className="bg-gray-200 px-1 rounded">useCounterStore</code> will reactively update.
      </p>
    </div>
  );
};

export default App;