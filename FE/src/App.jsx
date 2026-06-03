import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ConceptSection from './components/ConceptSection';
import DialecticsSection from './components/DialecticsSection';
import VietnamSection from './components/VietnamSection';
import Footer from './components/Footer';
import { BookPage } from './book/BookPage';
import { ThemeProvider } from './themeContext';

function AppContent() {
  const [currentView, setCurrentView] = useState('doc-sach');

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#home') {
        setCurrentView('home');
        window.scrollTo(0, 0);
      } else if (window.location.hash === '#doc-sach' || window.location.hash === '#flipbook') {
        setCurrentView('doc-sach');
        window.scrollTo(0, 0);
      } else if (window.location.hash === '#trien-lam-3d') {
        setCurrentView('trien-lam-3d');
        window.scrollTo(0, 0);
      } else {
        setCurrentView('doc-sach');
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (currentView === 'doc-sach') {
    return <BookPage skipIntro={true} initialViewMode="reading" />;
  }

  if (currentView === 'trien-lam-3d') {
    return <BookPage skipIntro={true} initialViewMode="showcase" />;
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
