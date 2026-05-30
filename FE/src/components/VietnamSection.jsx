import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const VietnamSection = () => {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.vn-content', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%'
      },
      scale: 0.95,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }, { scope: container });

  return (
    <section id="dinh-huong" ref={container} className="w-full px-6 md:px-12 lg:px-24 py-16 md:py-24 bg-theme-bg-muted transition-colors duration-500">
      <div className="vn-content max-w-4xl mx-auto bg-theme-bg rounded-3xl p-8 md:p-12 shadow-xl border border-theme-border relative overflow-hidden">
        {/* Nền họa tiết hoa văn mờ */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-theme-primary via-theme-accent to-theme-primary"></div>
        
        <div className="text-center mb-10">
          <h3 className="font-sans text-sm font-bold text-theme-accent uppercase tracking-widest mb-3">Phần 3</h3>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-theme-text transition-colors duration-500">Ý nghĩa phương pháp luận & Định hướng tại Việt Nam</h2>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-theme-bg-muted rounded-2xl">
            <h4 className="font-bold text-theme-accent text-lg mb-2">1. Về mặt nhận thức</h4>
            <p className="text-theme-muted leading-relaxed">
              Phải quán triệt nguyên tắc khách quan: Mọi đường lối, chính sách, pháp luật đều phải xuất phát từ thực tế khách quan, từ điều kiện kinh tế - xã hội hiện tại, không được chủ quan duy ý chí.
            </p>
          </div>
          
          <div className="p-6 bg-theme-bg-muted rounded-2xl">
            <h4 className="font-bold text-theme-accent text-lg mb-2">2. Về mặt thực tiễn (Công cuộc Đổi mới)</h4>
            <ul className="list-disc list-inside text-theme-muted leading-relaxed space-y-2">
              <li>Đảng ta khẳng định: Phát triển kinh tế là trọng tâm, xây dựng Đảng là then chốt.</li>
              <li>Chủ trương xây dựng nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc.</li>
              <li>Phát huy truyền thống yêu nước, kết hợp với tinh hoa văn hóa nhân loại để tạo động lực tinh thần mạnh mẽ cho sự nghiệp công nghiệp hóa, hiện đại hóa đất nước.</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-theme-border text-center">
          <p className="font-serif text-xl md:text-2xl text-theme-text font-bold italic">
            "Không có thực tiễn, lý luận chỉ là sáo rỗng. Không có lý luận, thực tiễn là mù quáng."
          </p>
        </div>
      </div>
    </section>
  );
};
export default VietnamSection;
