import React, { useRef } from 'react';
import { Target, Compass, Flag } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const VietnamSection = () => {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.vn-card', {
      scale: 0.9,
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'back.out(1.5)',
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      }
    });
  }, { scope: container });

  return (
    <section ref={container} id="dinh-huong" className="px-6 md:px-12 lg:px-24 py-20 bg-[#FDFBF7]">
      <div className="vn-card max-w-4xl mx-auto text-center mb-16">
        <h3 className="font-sans text-sm font-bold text-[#C89B7B] uppercase tracking-widest mb-3">Phần 3</h3>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#3E2723]">Xây dựng nền tảng tinh thần VN hiện nay</h2>
        <p className="text-[#6D4C41] mt-4 max-w-2xl mx-auto">
          Tính tất yếu: Muốn xây dựng Chủ nghĩa xã hội thì tư tưởng và văn hóa phải "đi trước một bước" để làm bệ đỡ tinh thần.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="vn-card flex flex-col items-center text-center p-8 bg-[#F9F4EE] rounded-3xl border border-[#EFEBE4] hover:shadow-md transition-shadow">
          <div className="bg-white p-4 rounded-full shadow-sm mb-6 text-[#B26644]">
            <Compass className="w-8 h-8" />
          </div>
          <h4 className="font-bold text-[#3E2723] mb-4 text-lg">Kim chỉ nam</h4>
          <p className="text-[#6D4C41] text-sm leading-relaxed">
            Lấy chủ nghĩa Mác-Lênin và tư tưởng Hồ Chí Minh làm kim chỉ nam cho mọi hành động.
          </p>
        </div>

        <div className="vn-card flex flex-col items-center text-center p-8 bg-[#F9F4EE] rounded-3xl border border-[#EFEBE4] hover:shadow-md transition-shadow">
          <div className="bg-white p-4 rounded-full shadow-sm mb-6 text-[#B26644]">
            <Target className="w-8 h-8" />
          </div>
          <h4 className="font-bold text-[#3E2723] mb-4 text-lg">Kết hợp hài hòa</h4>
          <p className="text-[#6D4C41] text-sm leading-relaxed">
            Kết hợp hài hòa giữa truyền thống (giá trị tinh hoa lịch sử) và hiện đại (tiếp thu tinh túy nhân loại).
          </p>
        </div>

        <div className="vn-card flex flex-col items-center text-center p-8 bg-[#F9F4EE] rounded-3xl border border-[#EFEBE4] hover:shadow-md transition-shadow">
          <div className="bg-white p-4 rounded-full shadow-sm mb-6 text-[#B26644]">
            <Flag className="w-8 h-8" />
          </div>
          <h4 className="font-bold text-[#3E2723] mb-4 text-lg">Khắc phục điểm yếu</h4>
          <p className="text-[#6D4C41] text-sm leading-relaxed">
            Xóa bỏ tư tưởng, tâm lý tiểu nông (ích kỷ, manh mún, tùy tiện, thiếu tác phong công nghiệp) để phù hợp với nền kinh tế thị trường.
          </p>
        </div>
      </div>
    </section>
  );
};
export default VietnamSection;
