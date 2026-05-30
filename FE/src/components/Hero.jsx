import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full flex flex-col-reverse lg:flex-row items-stretch bg-[#FDFBF7] overflow-hidden">
      {/* Left Column (Text & CTA) */}
      <div className="w-full lg:w-[55%] flex flex-col justify-center px-6 md:px-12 lg:px-24 py-16 lg:py-28 z-10 bg-gradient-to-br from-[#FDFBF7] via-[#FDFBF7] to-[#F5E6D3]">
        <h2 className="font-serif text-[2.5rem] md:text-5xl lg:text-[3.8rem] font-bold text-[#3E2723] leading-[1.1] mb-6 md:mb-8">
          Ý THỨC XÃ HỘI: CẦU NỐI GIỮA TRIẾT HỌC VÀ CUỘC SỐNG ĐỜI THƯỜNG.
        </h2>
        <p className="font-sans text-lg md:text-xl text-[#6D4C41] mb-8 md:mb-10 max-w-lg leading-relaxed">
          Khám phá các góc nhìn triết học về cộng đồng, trách nhiệm và sự đồng cảm.
        </p>
        <div>
          <button className="bg-[#C89B7B] text-white font-sans font-semibold text-[17px] px-8 py-3.5 rounded-full hover:bg-[#B88A68] transition-all transform hover:-translate-y-0.5 shadow-md">
            Khám phá ngay
          </button>
        </div>
      </div>

      {/* Right Column (Image) */}
      <div className="w-full lg:w-[45%] h-[350px] md:h-[450px] lg:h-auto relative z-0">
        {/* Soft fading gradient to blend image into the left background */}
        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#FDFBF7] via-transparent to-transparent h-32 w-full lg:h-full lg:w-48 z-10 bottom-0 lg:left-0 pointer-events-none"></div>
        
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
          alt="People discussing in a modern cafe"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </section>
  );
};

export default Hero;
