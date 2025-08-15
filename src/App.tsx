import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AdminPanel from './pages/AdminPanel';
import ChannelPage from './pages/ChannelPage';
import Setup from './pages/Setup';
import { ChannelProvider } from './context/ChannelContext';
import './App.css';

function App() {
  const [isSetupComplete, setIsSetupComplete] = useState(false);

  useEffect(() => {
    // Check if setup is complete
    const setupComplete = localStorage.getItem('roadsports_setup_complete');
    setIsSetupComplete(setupComplete === 'true');
  }, []);

  if (!isSetupComplete) {
    return <Setup onSetupComplete={() => setIsSetupComplete(true)} />;
  }

  return (
    <ChannelProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/channel/:id" element={<ChannelPage />} />
          </Routes>
        </div>
      </Router>
    </ChannelProvider>
  );
}

export default App;