import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { TopUpPage } from './pages/TopUpPage';

type PageType = 'landing' | 'topup';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');

  const handleStartTopUp = () => {
    setCurrentPage('topup');
  };

  const handleBackToLanding = () => {
    setCurrentPage('landing');
  };

  const handleLogoClick = () => {
    setCurrentPage('landing');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      <Header onLogoClick={handleLogoClick} />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {currentPage === 'landing' && (
          <LandingPage onStartTopUp={handleStartTopUp} />
        )}
        {currentPage === 'topup' && (
          <TopUpPage onBack={handleBackToLanding} />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
