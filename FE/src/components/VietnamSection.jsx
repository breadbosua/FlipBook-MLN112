import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const VietnamSection = () => {
  const container = useRef();

  useGSAP(() => {
    gsap.fromTo('.vn-content', 
      { scale: 0.95, opacity: 0 },
      {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power3.out'
      }
    );
  }, { scope: container });

  return (
    <section id="dinh-huong" ref={container} className="w-full px-6 md:px-12 lg:px-24 py-16 md:py-24 bg-theme-bg-muted transition-colors duration-500">
      <div className="vn-content max-w-6xl mx-auto bg-theme-bg rounded-3xl p-8 md:p-12 shadow-xl border border-theme-border relative overflow-hidden">
        {/* Nền họa tiết hoa văn mờ */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-theme-primary via-theme-accent to-theme-primary"></div>
        
        <div className="text-center mb-12">
          <h3 className="font-sans text-sm font-bold text-theme-accent uppercase tracking-widest mb-3">Phần 3</h3>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-theme-text transition-colors duration-500">Ý nghĩa phương pháp luận & Định hướng tại Việt Nam</h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 items-stretch">
          <div className="w-full lg:w-[45%] shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=80" 
              alt="Việt Nam phát triển" 
              className="w-full h-full min-h-[300px] object-cover rounded-2xl shadow-lg hover:scale-[1.02] transition-transform duration-500" 
            />
          </div>

          <div className="w-full lg:w-[55%] space-y-6 flex flex-col justify-center">
            <div className="p-6 md:p-8 bg-theme-bg-muted rounded-2xl shadow-sm border border-theme-border/50 hover:-translate-y-1 transition-transform">
              <h4 className="font-bold text-theme-accent text-xl mb-3">1. Về mặt nhận thức</h4>
              <p className="text-theme-muted leading-relaxed text-[15px]">
                Phải luôn quán triệt nguyên tắc khách quan: Mọi đường lối, chính sách, pháp luật đều phải xuất phát từ thực tế khách quan, từ điều kiện kinh tế - xã hội cụ thể, tuyệt đối không được chủ quan duy ý chí.
              </p>
            </div>
            
            <div className="p-6 md:p-8 bg-theme-bg-muted rounded-2xl shadow-sm border border-theme-border/50 hover:-translate-y-1 transition-transform">
              <h4 className="font-bold text-theme-accent text-xl mb-4">2. Về mặt thực tiễn (Công cuộc Đổi mới)</h4>
              <ul className="list-disc list-outside ml-4 text-theme-muted leading-relaxed space-y-3 text-[15px]">
                <li>Đảng ta luôn khẳng định: <strong>Phát triển kinh tế là trọng tâm, xây dựng Đảng là then chốt.</strong> Điều này hoàn toàn phù hợp với nguyên lý Tồn tại xã hội quyết định Ý thức xã hội.</li>
                <li>Chủ trương <strong>xây dựng nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc</strong>, tôn trọng tính kế thừa và độc lập tương đối của ý thức xã hội.</li>
                <li>Khơi dậy và phát huy mạnh mẽ truyền thống yêu nước, kết hợp tinh hoa văn hóa nhân loại để tạo động lực tinh thần to lớn cho sự nghiệp CNH, HĐH đất nước.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-theme-border text-center">
          <p className="font-serif text-xl md:text-2xl text-theme-text font-bold italic opacity-90">
            "Không có thực tiễn, lý luận chỉ là sáo rỗng. Không có lý luận, thực tiễn là mù quáng."
          </p>
        </div>
      </div>
    </section>
  );
};
export default VietnamSection;
