import React from 'react';
import { HeartHandshake, Scale, Users } from 'lucide-react';

const FeaturedTopics = () => {
  const cards = [
    {
      icon: <HeartHandshake className="w-12 h-12 text-[#3E2723] mb-5 mx-auto stroke-[1.5]" />,
      title: "ĐẠO ĐỨC CHĂM SÓC",
      desc: "Chúng ta không sinh ra chỉ vì bản thân mình, mà còn vì Tổ quốc và cộng đồng."
    },
    {
      icon: <Scale className="w-12 h-12 text-[#3E2723] mb-5 mx-auto stroke-[1.5]" />,
      title: "CÔNG LÝ PHÂN PHỐI",
      desc: "Khám phá các góc nhìn triết học về cộng đồng, trách nhiệm và sự đồng cảm."
    },
    {
      icon: <Users className="w-12 h-12 text-[#3E2723] mb-5 mx-auto stroke-[1.5]" />,
      title: "BÌNH ĐẲNG XÃ HỘI",
      desc: "Chúng ta không sinh ra chỉ vì bản thân mình, mà còn vì Tổ quốc và cộng đồng."
    }
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-20 bg-[#FDFBF7]">
      <h3 className="font-sans text-xl md:text-2xl font-bold text-[#3E2723] mb-10 uppercase tracking-widest">
        Chủ đề nổi bật
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {/* Topic Cards */}
        {cards.map((card, idx) => (
          <div 
            key={idx} 
            className="bg-white rounded-3xl p-8 lg:p-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-all duration-300 text-center flex flex-col items-center group cursor-pointer"
          >
            <div className="transform group-hover:scale-110 transition-transform duration-300">
              {card.icon}
            </div>
            <h4 className="font-sans font-bold text-[16px] text-[#3E2723] mb-4 tracking-wide">
              {card.title}
            </h4>
            <p className="font-sans text-[14px] text-[#A1887F] leading-relaxed">
              {card.desc}
            </p>
          </div>
        ))}

        {/* Daily Quote Block */}
        <div className="bg-[#B26644] rounded-3xl p-8 lg:p-10 shadow-xl text-center flex flex-col justify-center items-center text-white relative overflow-hidden group">
          {/* Decorative Quote Mark */}
          <div className="absolute top-2 left-4 text-9xl text-white opacity-10 font-serif leading-none select-none group-hover:scale-110 transition-transform duration-500">
            "
          </div>
          
          <h4 className="font-sans font-bold text-sm mb-6 uppercase tracking-[0.15em] text-[#F5E6D3] relative z-10">
            Châm ngôn trong ngày
          </h4>
          <p className="font-serif text-[22px] md:text-[26px] leading-snug mb-6 relative z-10">
            "Chúng ta không sinh ra chỉ vì bản thân mình, mà còn vì Tổ quốc và cộng đồng."
          </p>
          <span className="font-sans text-[15px] text-[#F5E6D3] font-medium relative z-10">
            - Plato
          </span>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTopics;
