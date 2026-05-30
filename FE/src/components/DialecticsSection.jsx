import React, { useRef } from 'react';
import { ArrowRightLeft, Anchor, FastForward, History, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const DialecticsSection = () => {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.dialectic-item', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: container.current,
        start: 'top 75%',
      }
    });
  }, { scope: container });

  return (
    <section ref={container} id="bien-chung" className="px-6 md:px-12 lg:px-24 py-20 bg-[#F5E6D3] relative">
      <div className="dialectic-item max-w-4xl mx-auto text-center mb-16">
        <h3 className="font-sans text-sm font-bold text-[#B26644] uppercase tracking-widest mb-3">Phần 2</h3>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#3E2723]">Biện chứng giữa Tồn tại & Ý thức xã hội</h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        <div className="dialectic-item w-full lg:w-1/3 bg-[#B26644] p-8 rounded-3xl text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <ArrowRightLeft className="w-32 h-32" />
          </div>
          <h4 className="font-serif text-2xl font-bold mb-6 relative z-10">Tồn tại xã hội QUYẾT ĐỊNH Ý thức xã hội</h4>
          <p className="text-[#F9F4EE] mb-4 text-sm leading-relaxed relative z-10 font-medium">
            Có cái vật chất trước thì mới nảy sinh ra cái tinh thần sau.
          </p>
          <p className="text-[#F9F4EE] text-sm leading-relaxed relative z-10 opacity-90">
            Bản chất, nội dung và sự biến đổi của YTXH suy cho cùng đều do TTXH (đặc biệt là phương thức sản xuất) quyết định. Khi đời sống vật chất thay đổi thì tư tưởng, văn hóa sớm muộn cũng thay đổi theo.
          </p>
        </div>

        <div className="w-full lg:w-2/3">
          <div className="dialectic-item mb-8">
            <h4 className="font-serif text-2xl font-bold text-[#3E2723] mb-4">Tính độc lập tương đối của Ý thức xã hội</h4>
            <p className="text-[#6D4C41] leading-relaxed">
              Dù bị quyết định bởi TTXH, nhưng ý thức không phải là một "cái bóng" thụ động, nó có cuộc sống riêng qua 5 biểu hiện:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="dialectic-item bg-white p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <Anchor className="w-6 h-6 text-[#C89B7B] mb-3" />
              <strong className="text-[#3E2723] block mb-2">Tính lạc hậu</strong>
              <p className="text-[#6D4C41] text-sm">Đời sống vật chất thay đổi rồi nhưng tư duy, thói quen cũ, hủ tục lạc hậu vẫn dai dẳng bám theo.</p>
            </div>
            
            <div className="dialectic-item bg-white p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <FastForward className="w-6 h-6 text-[#C89B7B] mb-3" />
              <strong className="text-[#3E2723] block mb-2">Tính vượt trước (tiên tiến)</strong>
              <p className="text-[#6D4C41] text-sm">Những tư tưởng khoa học có khả năng đi trước thời đại, dự báo tương lai (dựa trên nền tảng thực tế).</p>
            </div>

            <div className="dialectic-item bg-white p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <History className="w-6 h-6 text-[#C89B7B] mb-3" />
              <strong className="text-[#3E2723] block mb-2">Tính kế thừa</strong>
              <p className="text-[#6D4C41] text-sm">Ý thức thời sau kế thừa các giá trị, tư tưởng của các thời kỳ lịch sử trước đó.</p>
            </div>

            <div className="dialectic-item bg-white p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <ArrowRightLeft className="w-6 h-6 text-[#C89B7B] mb-3" />
              <strong className="text-[#3E2723] block mb-2">Sự tác động qua lại</strong>
              <p className="text-[#6D4C41] text-sm">Các hình thái YTXH tác động lẫn nhau (chính trị tác động pháp luật, đạo đức ảnh hưởng nghệ thuật...).</p>
            </div>

            <div className="dialectic-item bg-[#3E2723] p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform md:col-span-2 text-white">
              <Zap className="w-6 h-6 text-[#F5E6D3] mb-3" />
              <strong className="text-[#F5E6D3] block mb-2">Tính năng động (Tác động trở lại)</strong>
              <p className="text-[#EFEBE4] text-sm">Tư tưởng tiến bộ, khoa học sẽ thúc đẩy xã hội phát triển qua hoạt động thực tiễn; ngược lại, tư tưởng phản tiến bộ sẽ kìm hãm xã hội.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default DialecticsSection;
