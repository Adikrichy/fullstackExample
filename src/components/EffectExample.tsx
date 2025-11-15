import { useState, useEffect, useRef, ChangeEvent } from 'react';
import '../styles/Effect.css';

function EffectExample() {
  const [count, setCount] = useState<number>(0);
  const [text, setText] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);
  const renderCount = useRef<number>(0);

  useEffect(() => {
    console.log(`Counter value is now: ${count}`);
    document.title = `Count: ${count}`;
  }, [count]);

  useEffect(() => {
    console.log('Component mounted!');
    
    return () => {
      console.log('Component will unmount');
      document.title = 'React Chapter 8';
    };
  }, []);

  useEffect(() => {
    renderCount.current = renderCount.current + 1;
  });

  const focusInput = () => {
    inputRef.current?.focus();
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
            onChange={(e: ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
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
