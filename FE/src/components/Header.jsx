import React, { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { name: "Khái niệm", href: "#khai-niem" },
    // { name: "Biện chứng", href: "#bien-chung" },
    // { name: "Định hướng VN", href: "#dinh-huong" },
    { name: "Đọc sách", href: "#doc-sach" },
    { name: "Triển lãm 3D", href: "#trien-lam-3d" }
  ];

  return (
    <header className="w-full px-6 md:px-12 lg:px-24 py-6 flex justify-between items-center relative z-50 bg-theme-bg transition-colors duration-500">
      <div className="flex items-center gap-3">
        <BookOpen className="w-8 h-8 md:w-9 md:h-9 text-theme-primary transition-colors duration-500" strokeWidth={1.5} />
        <h1 className="font-serif text-lg md:text-xl font-bold text-theme-text leading-tight flex flex-col tracking-wide transition-colors duration-500">
          <span>TRIẾT HỌC</span>
          <span>MÁC - LÊNIN</span>
        </h1>
      </div>

      <nav className="hidden lg:flex items-center gap-8 font-sans font-medium text-[15px] text-theme-text transition-colors duration-500">
        {navLinks.map((link, index) => (
          <a
            key={index}
            href={link.href}
            className={`transition-colors hover:text-theme-primary ${index === 0
              ? 'bg-theme-primary text-white px-5 py-1.5 rounded-full hover:text-white shadow-sm'
              : ''
              }`}
          >
            {link.name}
          </a>
        ))}
        <ThemeSwitcher />
      </nav>

      <div className="lg:hidden flex items-center gap-4">
        <ThemeSwitcher />
        <button
          className="text-theme-text p-2 hover:bg-theme-bg-alt rounded-full transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-theme-bg shadow-xl lg:hidden flex flex-col py-2 border-t border-theme-border animate-in slide-in-from-top-2 transition-colors duration-500">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`w-full px-8 py-4 font-sans font-medium text-theme-text hover:bg-theme-bg-alt transition-colors ${index === 0 ? 'text-theme-accent bg-theme-bg-muted' : ''
                }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
