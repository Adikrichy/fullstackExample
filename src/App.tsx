import { useState } from 'react';
import Counter from './components/Counter';
import MyList from './components/MyList';
import MyTable from './components/MyTable';
import MyForm from './components/MyForm';
import ConditionalExample from './components/ConditionalExample';
import ContextExample from './components/ContextExample';
import EffectExample from './components/EffectExample';
import WeatherApp from './components/WeatherApp';
import GitHubSearch from './components/GitHubSearch';
import GitHubReactQuery from './components/GitHubReactQuery';
import './App.css';

type ComponentType = 'counter' | 'effect' | 'list' | 'table' | 'form' | 'conditional' | 'context' | 'weather' | 'github' | 'github-query';

function App() {
  const [activeComponent, setActiveComponent] = useState<ComponentType>('counter');

  const renderComponent = () => {
    switch(activeComponent) {
      case 'counter':
        return <Counter />;
      case 'effect':
        return <EffectExample />;
      case 'list':
        return <MyList />;
      case 'table':
        return <MyTable />;
      case 'form':
        return <MyForm />;
      case 'conditional':
        return <ConditionalExample />;
      case 'context':
        return <ContextExample />;
      case 'weather':
        return <WeatherApp />;
      case 'github':
        return <GitHubSearch />;
      case 'github-query':
        return <GitHubReactQuery />;
      default:
        return <Counter />;
    }
  };

  return (
    <div className="App">
      <h1>React Chapters 8, 9 & 10 - Examples</h1>
      
      <div className="navigation">
        <button onClick={() => setActiveComponent('counter')}>Counter</button>
        <button onClick={() => setActiveComponent('effect')}>useEffect</button>
        <button onClick={() => setActiveComponent('list')}>List</button>
        <button onClick={() => setActiveComponent('table')}>Table</button>
        <button onClick={() => setActiveComponent('form')}>Form</button>
        <button onClick={() => setActiveComponent('conditional')}>Conditional</button>
        <button onClick={() => setActiveComponent('context')}>Context</button>
        <button onClick={() => setActiveComponent('weather')}>Weather API</button>
        <button onClick={() => setActiveComponent('github')}>GitHub Search</button>
        <button onClick={() => setActiveComponent('github-query')}>React Query</button>
      </div>

      <div className="component-container">
        {renderComponent()}
      </div>
    </div>
  );
}

export default App;



