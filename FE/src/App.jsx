import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ConceptSection from './components/ConceptSection';
import DialecticsSection from './components/DialecticsSection';
import VietnamSection from './components/VietnamSection';
import Footer from './components/Footer';
import FlipBookPage from './components/FlipBookPage';

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#flipbook') {
        setCurrentView('flipbook');
        window.scrollTo(0, 0); // Reset scroll khi vào trang fullscreen
      } else {
        setCurrentView('home');
      }
    };
    
    // Lắng nghe thay đổi url hash
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Chạy lúc mới load web
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Render trang Fullscreen nếu bấm vào link #flipbook
  if (currentView === 'flipbook') {
    return <FlipBookPage />;
  }

  // Render Landing Page bình thường
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3E2723] selection:bg-[#C89B7B] selection:text-white scroll-smooth">
      <div className="max-w-[1536px] mx-auto bg-[#FDFBF7] shadow-2xl relative overflow-hidden">
        <Header />

        <main>
          <Hero />
          <ConceptSection />
          <DialecticsSection />
          <VietnamSection />
        </main>

        <Footer />

        <div className="hidden md:block text-center pb-8 bg-[#FDFBF7] text-[#A1887F] font-sans text-[13px]">
          © 2026 học Mác - Lênin. Học phần Sinh viên.
        </div>
      </div>
    </div>
  );
}
