import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Hero = () => {
  const container = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from('.hero-text', {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    }).from('.hero-img', {
      x: 50,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    }, "-=0.8");
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full flex flex-col-reverse lg:flex-row items-stretch bg-[#FDFBF7] overflow-hidden">
      <div className="w-full lg:w-[55%] flex flex-col justify-center px-6 md:px-12 lg:px-24 py-16 lg:py-28 z-10 bg-gradient-to-br from-[#FDFBF7] via-[#FDFBF7] to-[#F5E6D3]">
        <h4 className="hero-text font-sans text-sm font-bold text-[#B26644] uppercase tracking-widest mb-4">Hệ Thống Kiến Thức</h4>
        <h2 className="hero-text font-serif text-[2.5rem] md:text-5xl lg:text-[4rem] font-bold text-[#3E2723] leading-[1.1] mb-6 md:mb-8">
          Ý THỨC XÃ HỘI
        </h2>
        <p className="hero-text font-sans text-lg md:text-xl text-[#6D4C41] mb-8 md:mb-10 max-w-lg leading-relaxed">
          Khám phá Tồn tại xã hội, Ý thức xã hội và mối quan hệ biện chứng quy định sự phát triển của nền tảng tinh thần xã hội.
        </p>
        <div className="hero-text">
          <a href="#khai-niem" className="inline-block bg-[#C89B7B] text-white font-sans font-semibold text-[17px] px-8 py-3.5 rounded-full hover:bg-[#B88A68] transition-all transform hover:-translate-y-0.5 shadow-md">
            Bắt đầu học ngay
          </a>
        </div>
      </div>

      <div className="hero-img w-full lg:w-[45%] h-[350px] md:h-[450px] lg:h-auto relative z-0">
        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#FDFBF7] via-transparent to-transparent h-32 w-full lg:h-full lg:w-48 z-10 bottom-0 lg:left-0 pointer-events-none"></div>

        {/* Changed image to a more philosophical/classic statue image */}
        <img
          src="https://images.unsplash.com/photo-1561344640-2453889cde5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80"
          alt="Philosophical marble statue"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </section>
  );
};
export default Hero;
