import React from 'react';
import { BookOpen, Github, Mail, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-theme-bg text-theme-text py-12 px-6 md:px-12 lg:px-24 border-t border-theme-border transition-colors duration-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-theme-primary" />
            <h2 className="font-serif text-xl font-bold tracking-wide">Triết học Mác-Lênin</h2>
          </div>
          <p className="text-theme-muted text-sm text-center md:text-left max-w-sm">
            Portal học tập chuyên sâu, ứng dụng công nghệ 3D mang lại trải nghiệm khám phá kiến thức triết học sinh động và trực quan.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="w-10 h-10 rounded-full bg-theme-bg-muted flex items-center justify-center text-theme-muted hover:bg-theme-primary hover:text-white transition-all">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-theme-bg-muted flex items-center justify-center text-theme-muted hover:bg-theme-primary hover:text-white transition-all">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-theme-bg-muted flex items-center justify-center text-theme-muted hover:bg-theme-primary hover:text-white transition-all">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
