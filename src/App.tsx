import React from 'react';
import HomePage from './pages/HomePage';
import AnimatedBackground from './components/AnimatedBackground';
import './styles/animations.css';

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10">
        <HomePage />
      </div>
    </div>
  );
}

export default App;