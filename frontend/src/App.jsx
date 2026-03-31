import React from 'react';
import { TravelProvider } from './context/TravelContext';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Result from './pages/Result.jsx';

function App() {
  return (
    <TravelProvider>
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f2f3ff 0%, #fdf8ff 100%)' }}>
        <Navbar />
        <main style={{ maxWidth: 1180, margin: '0 auto', padding: '28px 16px 32px' }}>
          <Home />
          <Result />
        </main>
      </div>
    </TravelProvider>
  );
}

export default App;
