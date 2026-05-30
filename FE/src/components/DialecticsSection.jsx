import React, { useRef } from 'react';
import { ArrowDownRight, RefreshCcw, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DialecticsSection = () => {
  const container = useRef();

  useGSAP(() => {
    const items = gsap.utils.toArray('.dia-item');
    gsap.from(items, {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 75%'
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out'
    });
  }, { scope: container });

  return (
    <section id="bien-chung" ref={container} className="w-full px-6 md:px-12 lg:px-24 py-16 md:py-24 bg-theme-bg transition-colors duration-500">
      <div className="dia-item max-w-4xl mx-auto text-center mb-16">
        <h3 className="font-sans text-sm font-bold text-theme-accent uppercase tracking-widest mb-3">Phần 2</h3>
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-theme-text transition-colors duration-500">Mối quan hệ Biện chứng</h2>
      </div>

      <div className="max-w-5xl mx-auto space-y-12">
        {/* Điểm 1 */}
        <div className="dia-item bg-theme-bg-muted rounded-3xl p-8 md:p-12 relative overflow-hidden border border-theme-border">
          <div className="absolute -right-10 -top-10 text-theme-bg-alt opacity-50">
            <ArrowDownRight className="w-64 h-64" />
          </div>
          <div className="relative z-10">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-theme-accent mb-4">1. Tồn tại xã hội quyết định Ý thức xã hội</h3>
            <p className="text-theme-text text-lg mb-6 max-w-2xl">
              Ý thức xã hội chỉ là sự phản ánh của tồn tại xã hội. Tồn tại xã hội như thế nào thì ý thức xã hội như thế ấy.
            </p>
            <div className="bg-theme-bg p-5 rounded-2xl border-l-4 border-theme-primary inline-block max-w-2xl">
              <p className="text-theme-muted italic">
                Khi tồn tại xã hội (nhất là phương thức sản xuất) biến đổi thì những tư tưởng, lý luận, quan điểm của xã hội cũng tất yếu biến đổi theo.
              </p>
            </div>
          </div>
        </div>

        {/* Điểm 2 */}
        <div className="dia-item bg-theme-bg-alt rounded-3xl p-8 md:p-12 border border-theme-border">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-theme-bg p-3 rounded-full text-theme-accent shadow-sm">
              <RefreshCcw className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-theme-text">2. Tính độc lập tương đối của Ý thức xã hội</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-theme-bg p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <h4 className="font-bold text-theme-text mb-2 text-lg">Thường lạc hậu hơn</h4>
              <p className="text-theme-muted text-sm">Nhiều thói quen, truyền thống, tư tưởng cũ vẫn tồn tại rất lâu dù cơ sở vật chất (TTXH) đã thay đổi.</p>
            </div>
            <div className="bg-theme-bg p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <h4 className="font-bold text-theme-text mb-2 text-lg">Có thể vượt trước</h4>
              <p className="text-theme-muted text-sm">Khoa học, triết học có khả năng dự báo, chỉ đạo sự phát triển của xã hội trong tương lai.</p>
            </div>
            <div className="bg-theme-bg p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <h4 className="font-bold text-theme-text mb-2 text-lg">Có tính kế thừa</h4>
              <p className="text-theme-muted text-sm">Các giai đoạn lịch sử sau luôn kế thừa những di sản tinh thần, văn hóa của thế hệ trước.</p>
            </div>
            <div className="bg-theme-bg p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <h4 className="font-bold text-theme-text mb-2 text-lg">Tác động qua lại</h4>
              <p className="text-theme-muted text-sm">Chính trị, pháp quyền, đạo đức, nghệ thuật, tôn giáo... thường xuyên tương tác, ảnh hưởng lẫn nhau.</p>
            </div>
            <div className="bg-theme-bg p-6 rounded-2xl shadow-sm md:col-span-2 lg:col-span-2 hover:-translate-y-1 transition-transform border border-theme-primary/30">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-6 h-6 text-theme-accent shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-theme-text mb-2 text-lg">Tác động trở lại Tồn tại xã hội</h4>
                  <p className="text-theme-muted text-sm">
                    Đây là biểu hiện quan trọng nhất! Nếu ý thức xã hội tiến bộ (ví dụ: đường lối chính sách đúng đắn), nó sẽ thúc đẩy xã hội phát triển nhanh chóng. Ngược lại, tư tưởng bảo thủ sẽ kìm hãm xã hội.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default DialecticsSection;
