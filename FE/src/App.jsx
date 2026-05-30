import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ConceptSection from './components/ConceptSection';
import DialecticsSection from './components/DialecticsSection';
import VietnamSection from './components/VietnamSection';
import Footer from './components/Footer';
import FlipBookPage from './components/FlipBookPage';
import { ThemeProvider } from './themeContext';

function AppContent() {
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#flipbook') {
        setCurrentView('flipbook');
        window.scrollTo(0, 0);
      } else {
        setCurrentView('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (currentView === 'flipbook') {
    return <FlipBookPage />;
  }

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text selection:bg-theme-primary selection:text-white scroll-smooth transition-colors duration-500">
      <div className="max-w-[1536px] mx-auto bg-theme-bg shadow-2xl relative overflow-hidden transition-colors duration-500">
        <Header />

        <main>
          <Hero />
          <ConceptSection />
          <DialecticsSection />
          <VietnamSection />
        </main>

        <Footer />

        <div className="hidden md:block text-center pb-8 bg-theme-bg text-theme-muted font-sans text-[13px] transition-colors duration-500">
          © 2026 học Mác - Lênin. Học phần Sinh viên.
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
