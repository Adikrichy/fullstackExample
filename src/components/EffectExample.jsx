import { useState, useEffect, useRef } from 'react';
import '../styles/Effect.css';

function EffectExample() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  const inputRef = useRef(null);
  const renderCount = useRef(0);

  // useEffect with dependency - runs when count changes
  useEffect(() => {
    console.log(`Counter value is now: ${count}`);
    document.title = `Count: ${count}`;
  }, [count]);

  // useEffect with empty array - runs only once after first render
  useEffect(() => {
    console.log('Component mounted!');
    
    // Cleanup function
    return () => {
      console.log('Component will unmount');
      document.title = 'React Chapter 8';
    };
  }, []);

  // Track render count using useRef
  useEffect(() => {
    renderCount.current = renderCount.current + 1;
  });

  // Focus input using useRef
  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div className="effect-container">
      <h2>useEffect & useRef Example</h2>
      
      <div className="section">
        <h3>useEffect with Dependencies</h3>
        <p className="counter-display">Count: {count}</p>
        <button onClick={() => setCount(count + 1)} className="effect-button">
          Increment Counter
        </button>
      </div>

      <div className="section">
        <h3>useRef Hook</h3>
        <p className="render-count">Component rendered: {renderCount.current} times</p>
        <div className="input-group">
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something..."
          />
          <button onClick={focusInput} className="effect-button">
            Focus Input
          </button>
        </div>
      </div>
    </div>
  );
}

export default EffectExample;

