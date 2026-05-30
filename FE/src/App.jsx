import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ConceptSection from './components/ConceptSection';
import DialecticsSection from './components/DialecticsSection';
import VietnamSection from './components/VietnamSection';

export default function App() {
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
          © 2024 - Triết học Mác - Lênin. Học phần Sinh viên.
        </div>
      </div>
    </div>
  );
}
