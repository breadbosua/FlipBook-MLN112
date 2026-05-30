import React from 'react';
import { Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="px-6 md:px-12 lg:px-24 py-16 bg-[#FDFBF7] border-t border-[#EFEBE4] flex flex-col md:flex-row justify-between items-start gap-12 lg:gap-24">
      {/* Quick Links Group */}
      <div className="flex flex-col w-full md:w-auto">
        <h5 className="font-sans font-bold text-[#3E2723] mb-6 uppercase text-[13px] tracking-[0.15em]">
          Quick Links
        </h5>
        <div className="flex flex-col gap-3 font-sans text-[15px] text-[#3E2723] font-medium">
          <a href="#Trangchu" className="hover:text-[#C89B7B] transition-colors">Trang chủ</a>
          <a href="#Chude" className="hover:text-[#C89B7B] transition-colors">Chủ đề</a>
          <a href="#Thuvien" className="hover:text-[#C89B7B] transition-colors">Thư viện</a>
          <a href="#Congdong" className="hover:text-[#C89B7B] transition-colors">Cộng đồng</a>
          <a href="#Gioithieu" className="hover:text-[#C89B7B] transition-colors">Giới thiệu</a>
        </div>
      </div>

      {/* Newsletter Input */}
      <div className="w-full md:flex-1 max-w-sm">
        <h5 className="font-sans font-bold text-[#3E2723] mb-6 uppercase text-[13px] tracking-[0.15em]">
          Newsletter Sign Up
        </h5>
        <form className="relative flex items-center w-full" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full bg-white border border-[#EFEBE4] rounded-full py-3.5 pl-6 pr-14 outline-none font-sans text-[15px] text-[#3E2723] placeholder-[#A1887F] focus:border-[#C89B7B] focus:ring-1 focus:ring-[#C89B7B] transition-all shadow-sm"
            required
          />
          <button 
            type="submit"
            className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#C89B7B] w-11 flex items-center justify-center rounded-full text-white hover:bg-[#B88A68] transition-colors shadow-sm"
            aria-label="Subscribe to newsletter"
          >
            <Send className="w-4 h-4 ml-[-2px]" />
          </button>
        </form>
      </div>
      
      {/* Copyright Notice (Mobile Only) */}
      <div className="w-full flex justify-center text-sm text-[#A1887F] font-sans md:hidden mt-2 pt-8 border-t border-[#EFEBE4]">
        © 2024 - Social Philosophy
      </div>
    </footer>
  );
};

export default Footer;
