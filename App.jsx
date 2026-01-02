import { useState } from 'react';
import Sidebar from './components/Sidebar';
import DemoPanel from './components/DemoPanel';
import hooksData from './hooks/hooksData';
import './App.css';

function App() {
  const [selectedHook, setSelectedHook] = useState(hooksData[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHooks = hooksData.filter(hook =>
    hook.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hook.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <h1>React Hooks Playground</h1>
        <input
          type="text"
          placeholder="Search hooks... (e.g. effect, memo)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />
      </header>

      <div className="main-layout">
        <Sidebar
          hooks={filteredHooks}
          selectedHook={selectedHook}
          onSelectHook={setSelectedHook}
        />
        <DemoPanel selectedHook={selectedHook} />
      </div>
    </div>
  );
}

export default App;