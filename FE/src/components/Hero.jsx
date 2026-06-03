import React, { Suspense, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { Book } from '../book/Book';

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
    }).from('.hero-book-canvas', {
      scale: 0.9,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out'
    }, "-=0.8");
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full flex flex-col-reverse lg:flex-row items-stretch hero-bg overflow-hidden transition-colors duration-500">
      <div className="w-full lg:w-[55%] flex flex-col justify-center px-6 md:px-12 lg:px-24 py-16 lg:py-28 z-10 bg-gradient-to-br from-theme-bg via-theme-bg to-theme-bg-alt transition-colors duration-500">
        <h4 className="hero-text font-sans text-sm font-bold text-theme-accent uppercase tracking-widest mb-4">Hệ Thống Kiến Thức</h4>
        <h2 className="hero-text font-serif text-[2.5rem] md:text-5xl lg:text-[4rem] font-bold text-theme-text leading-[1.1] mb-6 md:mb-8">
          Ý THỨC XÃ HỘI
        </h2>
        <p className="hero-text font-sans text-lg md:text-xl text-theme-muted mb-8 md:mb-10 max-w-lg leading-relaxed">
          Khám phá Tồn tại xã hội, Ý thức xã hội và mối quan hệ biện chứng quy định sự phát triển của nền tảng tinh thần xã hội.
        </p>
        <div className="hero-text flex flex-wrap gap-4">
          <a href="#khai-niem" className="inline-block bg-theme-primary text-white font-sans font-semibold text-[17px] px-8 py-3.5 rounded-full hover:bg-theme-primary-hover transition-all transform hover:-translate-y-0.5 shadow-md">
            Bắt đầu học ngay
          </a>
          <a href="#doc-sach" className="inline-block border-2 border-theme-primary text-theme-accent font-sans font-semibold text-[17px] px-8 py-3.5 rounded-full hover:bg-theme-bg-alt transition-all transform hover:-translate-y-0.5 shadow-sm">
            Đọc Sách
          </a>
        </div>
      </div>

      <div className="hero-book-canvas w-full lg:w-[45%] h-[450px] md:h-[550px] lg:h-auto relative z-0 flex items-center justify-center hero-bg cursor-grab active:cursor-grabbing transition-colors duration-500">
        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-theme-bg via-transparent to-transparent h-32 w-full lg:h-full lg:w-48 z-10 bottom-0 lg:left-0 pointer-events-none transition-colors duration-500"></div>

        <Canvas camera={{ position: [-0.5, 1, (typeof window !== 'undefined' && window.innerWidth > 800) ? 3.8 : 7], fov: 45 }} className="w-full h-full outline-none">
          <ambientLight intensity={1.0} />
          <directionalLight position={[5, 10, 5]} intensity={1.5} color="#FDFBF7" />
          <directionalLight position={[-10, 5, -5]} intensity={0.8} color="#C89B7B" />
          <Suspense fallback={null}>
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
              <group scale={[1.6, 1.6, 1.6]} position={[-0.1, -0.2, 0]}>
                <Book />
              </group>
            </Float>
          </Suspense>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 1.5} minPolarAngle={Math.PI / 6} />
        </Canvas>

        {/* <div className="absolute bottom-6 md:bottom-8 z-20 bg-white/90 backdrop-blur-sm px-5 py-2.5 rounded-full text-theme-accent text-[13px] md:text-sm font-sans shadow-sm pointer-events-none flex flex-col items-center border border-theme-border">
          <div><span className="font-bold">Nhấn</span> để lật trang (4 trang)</div>
          <div><span className="font-bold">Kéo</span> để xoay 360°</div>
        </div> */}
      </div>
    </section>
  );
};
export default Hero;
