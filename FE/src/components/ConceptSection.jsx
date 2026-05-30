import React, { useRef } from 'react';
import { Globe, BrainCircuit } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const ConceptSection = () => {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.concept-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      }
    });
  }, { scope: container });

  return (
    <section ref={container} id="khai-niem" className="px-6 md:px-12 lg:px-24 py-20 bg-[#FDFBF7]">
      <div className="concept-card max-w-4xl mx-auto text-center mb-16">
        <h3 className="font-sans text-sm font-bold text-[#C89B7B] uppercase tracking-widest mb-3">Phần 1</h3>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#3E2723]">Khái niệm Tồn tại xã hội & Ý thức xã hội</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="concept-card bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow border border-[#EFEBE4]">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-[#F5E6D3] p-3 rounded-full text-[#B26644]">
              <Globe className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-[#3E2723]">Tồn tại xã hội (Mặt vật chất)</h4>
          </div>
          <p className="text-[#6D4C41] mb-4 leading-relaxed">
            Là toàn bộ sinh hoạt vật chất và những điều kiện khách quan quy định sự sinh tồn, phát triển của xã hội.
          </p>
          <div className="bg-[#F9F4EE] p-5 rounded-2xl">
            <p className="font-bold text-[#3E2723] mb-3">3 yếu tố cơ bản cấu thành:</p>
            <ul className="space-y-3 text-[#6D4C41] text-sm">
              <li className="flex gap-2">
                <span className="text-[#B26644] font-bold">•</span> 
                <span><strong>Điều kiện tự nhiên - địa lý:</strong> Thời tiết, khí hậu, tài nguyên, sông ngòi...</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#B26644] font-bold">•</span> 
                <span><strong>Điều kiện dân số - dân cư:</strong> Mật độ, tốc độ tăng trưởng, phân bố dân cư...</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#B26644] font-bold">•</span> 
                <span><strong>Phương thức sản xuất:</strong> Cách thức con người làm ra của cải <em>(Yếu tố quyết định nhất)</em>.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="concept-card bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow border border-[#EFEBE4]">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-[#F5E6D3] p-3 rounded-full text-[#B26644]">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-[#3E2723]">Ý thức xã hội (Mặt tinh thần)</h4>
          </div>
          <p className="text-[#6D4C41] mb-4 leading-relaxed">
            Là phương diện tinh thần của xã hội, nảy sinh từ TTXH và phản ánh TTXH trong những giai đoạn lịch sử nhất định.
          </p>
          <ul className="space-y-3 text-[#6D4C41] text-sm mb-4">
            <li className="flex gap-2">
              <span className="text-[#B26644] font-bold">•</span> 
              <span><strong>Biểu hiện:</strong> Học thuật, tư tưởng, văn hóa, tập tục, nếp sống...</span>
            </li>
          </ul>
          <div className="bg-[#F9F4EE] p-5 rounded-2xl">
            <p className="font-bold text-[#3E2723] mb-2">Tính giai cấp:</p>
            <p className="text-[#6D4C41] text-sm leading-relaxed">
              Trong xã hội có giai cấp, các giai cấp khác nhau sẽ có YTXH khác nhau. Ý thức của giai cấp thống trị thường chi phối và ảnh hưởng lên ý thức của giai cấp bị trị.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="concept-card bg-[#3E2723] text-white rounded-3xl p-8 shadow-lg">
          <h4 className="font-serif text-2xl font-bold mb-6 text-[#F5E6D3]">Hai góc độ phân loại của YTXH</h4>
          <div className="space-y-6">
            <div>
              <p className="font-bold text-[#C89B7B] mb-2">Theo trình độ phản ánh:</p>
              <ul className="space-y-2 text-[#EFEBE4] text-sm pl-4 border-l-2 border-[#C89B7B]/30">
                <li><strong>Ý thức kinh nghiệm:</strong> Tri thức thu được từ cuộc sống hàng ngày, mang tính trực tiếp, tự phát.</li>
                <li><strong>Ý thức lý luận:</strong> Các học thuyết, lý thuyết mang tính trừu tượng, khái quát cao, được hình thành tự giác.</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-[#C89B7B] mb-2">Theo cấu trúc tâm lý:</p>
              <ul className="space-y-2 text-[#EFEBE4] text-sm pl-4 border-l-2 border-[#C89B7B]/30">
                <li><strong>Tâm lý xã hội:</strong> Tình cảm, tập quán, phong tục... hình thành tự phát, lâu dài.</li>
                <li><strong>Hệ tư tưởng:</strong> Hệ thống quan điểm của một giai cấp, do các nhà tư tưởng xây dựng một cách tự giác.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="concept-card bg-white rounded-3xl p-8 shadow-sm border border-[#EFEBE4]">
          <h4 className="font-serif text-2xl font-bold text-[#3E2723] mb-6">Các hình thái ý thức xã hội phổ biến</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-[#F9F4EE] rounded-xl text-sm">
              <strong className="text-[#B26644] block mb-1">Ý thức chính trị</strong>
              <span className="text-[#6D4C41]">Phản ánh lợi ích giai cấp, gắn liền với nhà nước.</span>
            </div>
            <div className="p-4 bg-[#F9F4EE] rounded-xl text-sm">
              <strong className="text-[#B26644] block mb-1">Ý thức pháp quyền</strong>
              <span className="text-[#6D4C41]">Thể hiện ý chí của giai cấp thống trị qua luật pháp.</span>
            </div>
            <div className="p-4 bg-[#F9F4EE] rounded-xl text-sm">
              <strong className="text-[#B26644] block mb-1">Ý thức đạo đức</strong>
              <span className="text-[#6D4C41]">Các chuẩn mực, quan niệm điều chỉnh hành vi con người.</span>
            </div>
            <div className="p-4 bg-[#F9F4EE] rounded-xl text-sm">
              <strong className="text-[#B26644] block mb-1">Ý thức khoa học</strong>
              <span className="text-[#6D4C41]">Hệ thống tri thức chân thực bằng logic trừu tượng.</span>
            </div>
            <div className="p-4 bg-[#F9F4EE] rounded-xl text-sm">
              <strong className="text-[#B26644] block mb-1">Ý thức thẩm mỹ</strong>
              <span className="text-[#6D4C41]">Phản ánh hiện thực qua nghệ thuật và cái đẹp.</span>
            </div>
            <div className="p-4 bg-[#F9F4EE] rounded-xl text-sm">
              <strong className="text-[#B26644] block mb-1">Ý thức tôn giáo</strong>
              <span className="text-[#6D4C41]">Bù đắp cho sự bất lực của con người trước tự nhiên/xã hội.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ConceptSection;
