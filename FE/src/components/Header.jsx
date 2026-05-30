import React, { useState } from 'react';
import { Menu, X, HeartHandshake } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ["Trang chủ", "Chủ đề", "Thư viện", "Cộng đồng", "Giới thiệu"];

  return (
    <header className="w-full px-6 md:px-12 lg:px-24 py-6 flex justify-between items-center relative z-50 bg-[#FDFBF7]">
      {/* Logo Area */}
      <div className="flex items-center gap-3">
        <HeartHandshake className="w-8 h-8 md:w-9 md:h-9 text-[#C89B7B]" strokeWidth={1.5} />
        <h1 className="font-serif text-lg md:text-xl font-bold text-[#3E2723] leading-tight flex flex-col tracking-wide">
          <span>SOCIAL</span>
          <span>PHILOSOPHY</span>
        </h1>
      </div>
      
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center gap-8 font-sans font-medium text-[15px] text-[#3E2723]">
        {navLinks.map((link, index) => (
          <a 
            key={index} 
            href={`#${link}`} 
            className={`transition-colors hover:text-[#C89B7B] ${
              index === 0 
                ? 'bg-[#C89B7B] text-white px-5 py-1.5 rounded-full hover:text-white shadow-sm' 
                : ''
            }`}
          >
            {link}
          </a>
        ))}
      </nav>

      {/* Mobile Menu Toggle */}
      <button 
        className="lg:hidden text-[#3E2723] p-2 hover:bg-[#F5E6D3] rounded-full transition-colors"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
      </button>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#FDFBF7] shadow-xl lg:hidden flex flex-col py-2 border-t border-[#EFEBE4] animate-in slide-in-from-top-2">
          {navLinks.map((link, index) => (
            <a 
              key={index} 
              href={`#${link}`} 
              className={`w-full px-8 py-4 font-sans font-medium text-[#3E2723] hover:bg-[#F5E6D3] transition-colors ${
                index === 0 ? 'text-[#C89B7B] bg-[#F9F4EE]' : ''
              }`}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
