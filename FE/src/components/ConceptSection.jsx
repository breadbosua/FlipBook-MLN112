import React, { useRef } from 'react';
import { Globe, Lightbulb, Users, Map, Cpu } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ConceptSection = () => {
  const container = useRef();

  useGSAP(() => {
    const cards = gsap.utils.toArray('.concept-card');

    cards.forEach((card, i) => {
      gsap.fromTo(card, 
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: i * 0.1
        }
      );
    });
  }, { scope: container });

  return (
    <section id="khai-niem" ref={container} className="w-full px-6 md:px-12 lg:px-24 py-16 md:py-24 bg-theme-bg-muted transition-colors duration-500">
      <div className="concept-card max-w-4xl mx-auto text-center mb-16">
        <h3 className="font-sans text-sm font-bold text-theme-accent uppercase tracking-widest mb-3">Phần 1</h3>
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-theme-text transition-colors duration-500">Khái niệm Tồn tại xã hội & Ý thức xã hội</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="concept-card bg-theme-bg rounded-3xl p-8 md:p-10 shadow-sm border border-theme-border hover:shadow-md transition-all flex flex-col">
          <img
            src="https://res.cloudinary.com/dbtjki0vq/image/upload/v1780123598/img_20250226083914_fujkna.jpg"
            alt="Tồn tại xã hội"
            className="w-full h-auto rounded-2xl mb-8 shadow-sm hover:scale-[1.02] transition-transform duration-500"
          />
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-theme-bg-alt p-3 rounded-full text-theme-accent">
              <Globe className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-theme-text transition-colors duration-500">Tồn tại xã hội (Mặt vật chất)</h4>
          </div>
          <p className="text-theme-muted mb-6 leading-relaxed">
            Là toàn bộ sinh hoạt vật chất và những điều kiện khách quan quy định sự sinh tồn, phát triển của xã hội.
          </p>
          <div className="space-y-4 mt-auto">
            <h5 className="font-sans text-sm font-bold text-theme-text uppercase tracking-wide">3 yếu tố cơ bản cấu thành:</h5>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Map className="w-5 h-5 text-theme-primary shrink-0 mt-0.5" />
                <span className="text-theme-text text-[15px]"><strong>Điều kiện tự nhiên - địa lý:</strong> Thời tiết, khí hậu, tài nguyên...</span>
              </li>
              <li className="flex items-start gap-3">
                <Users className="w-5 h-5 text-theme-primary shrink-0 mt-0.5" />
                <span className="text-theme-text text-[15px]"><strong>Điều kiện dân cư:</strong> Mật độ, tốc độ tăng trưởng, phân bố...</span>
              </li>
              <li className="flex items-start gap-3">
                <Cpu className="w-5 h-5 text-theme-accent shrink-0 mt-0.5" />
                <span className="text-theme-text text-[15px]"><strong>Phương thức sản xuất:</strong> Cách thức làm ra của cải (Yếu tố quyết định nhất).</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="concept-card bg-theme-bg rounded-3xl p-8 md:p-10 shadow-sm border border-theme-border hover:shadow-md transition-all flex flex-col">
          <img
            src="https://res.cloudinary.com/dbtjki0vq/image/upload/v1780123597/Painting_Of_Lenin_rngzuw.jpg"
            alt="Ý thức xã hội"
            className="w-full h-auto rounded-2xl mb-8 shadow-sm hover:scale-[1.02] transition-transform duration-500"
          />
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-theme-bg-alt p-3 rounded-full text-theme-accent">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-theme-text transition-colors duration-500">Ý thức xã hội (Mặt tinh thần)</h4>
          </div>
          <p className="text-theme-muted mb-6 leading-relaxed">
            Là phương diện tinh thần của xã hội, nảy sinh từ Tồn tại xã hội và phản ánh Tồn tại xã hội trong những giai đoạn lịch sử nhất định.
          </p>
          <div className="space-y-4 mt-auto">
            <div className="p-4 bg-theme-bg-muted rounded-xl">
              <strong className="text-theme-text block mb-1">Biểu hiện:</strong>
              <span className="text-theme-muted text-sm">Học thuật, tư tưởng, văn hóa, tập tục, nếp sống...</span>
            </div>
            <div className="p-4 bg-theme-bg-muted rounded-xl border-l-4 border-theme-primary">
              <strong className="text-theme-text block mb-1">Tính giai cấp:</strong>
              <span className="text-theme-muted text-sm">Trong xã hội có giai cấp, các giai cấp khác nhau sẽ có ý thức xã hội khác nhau (thậm chí đối lập).</span>
            </div>
          </div>
        </div>
      </div>

      <div className="concept-card bg-theme-bg rounded-3xl p-8 shadow-sm border border-theme-border max-w-4xl mx-auto">
        <h4 className="font-serif text-2xl font-bold text-theme-text mb-6">Các hình thái ý thức xã hội phổ biến</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="p-4 bg-theme-bg-muted rounded-xl text-sm">
            <strong className="text-theme-accent block mb-1">Ý thức chính trị</strong>
            Phản ánh các quan hệ kinh tế - chính trị.
          </div>
          <div className="p-4 bg-theme-bg-muted rounded-xl text-sm">
            <strong className="text-theme-accent block mb-1">Ý thức pháp quyền</strong>
            Sự phản ánh các quan hệ pháp lý.
          </div>
          <div className="p-4 bg-theme-bg-muted rounded-xl text-sm">
            <strong className="text-theme-accent block mb-1">Ý thức đạo đức</strong>
            Quy tắc, chuẩn mực ứng xử.
          </div>
          <div className="p-4 bg-theme-bg-muted rounded-xl text-sm">
            <strong className="text-theme-accent block mb-1">Ý thức tôn giáo</strong>
            Niềm tin vào lực lượng siêu nhiên.
          </div>
          <div className="p-4 bg-theme-bg-muted rounded-xl text-sm">
            <strong className="text-theme-accent block mb-1">Ý thức thẩm mỹ</strong>
            Cảm thụ cái đẹp trong cuộc sống.
          </div>
          <div className="p-4 bg-theme-bg-muted rounded-xl text-sm">
            <strong className="text-theme-accent block mb-1">Ý thức khoa học</strong>
            Tri thức khách quan về tự nhiên, xã hội.
          </div>
        </div>
      </div>
    </section>
  );
};
export default ConceptSection;
