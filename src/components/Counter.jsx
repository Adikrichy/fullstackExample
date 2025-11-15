import { useState } from 'react';
import useTitle from '../hooks/useTitle';
import '../styles/Counter.css';

function Counter() {
  // count state with initial value 0
  const [count, setCount] = useState(0);
  
  // Use custom hook to update document title
  useTitle(`You clicked ${count} times`);

  return (
    <div className="counter-container">
      <h2>Counter Component</h2>
      <p className="counter-display">Counter = {count}</p>
      <div className="button-group">
        <button 
          className="counter-button"
          onClick={() => setCount(prevCount => prevCount + 1)}
        >
          Increment
        </button>
        <button 
          className="counter-button reset"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
        <button 
          className="counter-button decrement"
          onClick={() => setCount(prevCount => prevCount - 1)}
        >
          Decrement
        </button>
      </div>
    </div>
  );
}

export default Counter;

