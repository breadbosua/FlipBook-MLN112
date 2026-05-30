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
    items.forEach((item, i) => {
      gsap.fromTo(item, 
        { y: 40, opacity: 0 },
        {
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          delay: i * 0.1
        }
      );
    });
  }, { scope: container });

  return (
    <section id="bien-chung" ref={container} className="w-full px-6 md:px-12 lg:px-24 py-16 md:py-24 bg-theme-bg transition-colors duration-500">
      <div className="dia-item max-w-4xl mx-auto text-center mb-16">
        <h3 className="font-sans text-sm font-bold text-theme-accent uppercase tracking-widest mb-3">Phần 2</h3>
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-theme-text transition-colors duration-500">Mối quan hệ Biện chứng</h2>
      </div>

      <div className="max-w-6xl mx-auto space-y-12">
        {/* Điểm 1 */}
        <div className="dia-item bg-theme-bg-muted rounded-3xl p-8 md:p-10 relative overflow-hidden border border-theme-border flex flex-col md:flex-row gap-10 items-center">
          <div className="absolute -right-10 -top-10 text-theme-bg-alt opacity-50 z-0">
            <ArrowDownRight className="w-64 h-64" />
          </div>

          <div className="w-full md:w-[45%] relative z-10 shrink-0">
            <img
              src="https://res.cloudinary.com/dbtjki0vq/image/upload/v1780123600/7_20240423101039_oabuys.jpg"
              alt="Mối liên kết biện chứng"
              className="w-full h-auto rounded-2xl shadow-lg hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          <div className="w-full md:w-[55%] relative z-10">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-theme-accent mb-6">Tồn tại xã hội quyết định Ý thức xã hội</h3>
            <p className="text-theme-text text-lg mb-6 leading-relaxed">
              Ý thức xã hội chỉ là sự phản ánh của tồn tại xã hội. Tồn tại xã hội như thế nào thì ý thức xã hội như thế ấy.
            </p>
            <div className="bg-theme-bg p-5 rounded-2xl border-l-4 border-theme-primary shadow-sm">
              <p className="text-theme-muted italic leading-relaxed">
                Khi tồn tại xã hội (nhất là phương thức sản xuất) biến đổi thì những tư tưởng, lý luận, quan điểm của xã hội cũng tất yếu biến đổi theo một cách trực tiếp hoặc gián tiếp.
              </p>
            </div>
          </div>
        </div>

        {/* Điểm 2 */}
        <div className="dia-item bg-theme-bg-alt rounded-3xl p-8 md:p-10 border border-theme-border">
          <div className="flex flex-col md:flex-row gap-10 mb-10 items-center">
            <div className="w-full md:w-[60%]">
              <div className="flex items-center gap-4 mb-6">

                <h3 className="font-serif text-2xl md:text-3xl font-bold text-theme-text">Tính độc lập tương đối của Ý thức xã hội</h3>
              </div>
              <p className="text-theme-muted text-lg leading-relaxed">
                Ý thức xã hội không hoàn toàn thụ động mà có nhịp độ phát triển riêng, có khả năng tác động ngược trở lại nền tảng vật chất đã sinh ra nó.
              </p>
            </div>
            <div className="w-full md:w-[40%] shrink-0">
              <img
                src="https://res.cloudinary.com/dbtjki0vq/image/upload/v1780123599/aseet1_h9iqhm.png"
                alt="Tính độc lập tương đối"
                className="w-full h-auto rounded-2xl shadow-lg hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-theme-bg p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <h4 className="font-bold text-theme-text mb-3 text-[17px]">Thường lạc hậu hơn</h4>
              <p className="text-theme-muted text-sm leading-relaxed">Nhiều thói quen, truyền thống, tư tưởng cũ vẫn tồn tại dai dẳng dù cơ sở vật chất (TTXH) đã thay đổi.</p>
            </div>
            <div className="bg-theme-bg p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <h4 className="font-bold text-theme-text mb-3 text-[17px]">Có thể vượt trước</h4>
              <p className="text-theme-muted text-sm leading-relaxed">Khoa học, triết học tiên tiến có khả năng dự báo, chỉ đạo sự phát triển của xã hội trong tương lai.</p>
            </div>
            <div className="bg-theme-bg p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <h4 className="font-bold text-theme-text mb-3 text-[17px]">Có tính kế thừa</h4>
              <p className="text-theme-muted text-sm leading-relaxed">Các giai đoạn lịch sử sau luôn kế thừa có chọn lọc những di sản tinh thần, văn hóa của thế hệ trước.</p>
            </div>
            <div className="bg-theme-bg p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform">
              <h4 className="font-bold text-theme-text mb-3 text-[17px]">Tác động qua lại</h4>
              <p className="text-theme-muted text-sm leading-relaxed">Chính trị, pháp quyền, đạo đức, nghệ thuật, tôn giáo... luôn thường xuyên tương tác, ảnh hưởng lẫn nhau.</p>
            </div>

            <div className="bg-theme-bg p-6 rounded-2xl shadow-sm md:col-span-2 lg:col-span-4 hover:-translate-y-1 transition-transform border border-theme-primary/40 mt-2">
              <div className="flex items-start gap-4">
                <TrendingUp className="w-8 h-8 text-theme-accent shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-theme-text mb-3 text-lg">Tác động trở lại Tồn tại xã hội (Quan trọng nhất)</h4>
                  <p className="text-theme-muted leading-relaxed">
                    Nếu ý thức xã hội phản ánh đúng đắn quy luật khách quan (ví dụ: đường lối chính sách đúng đắn), nó sẽ thúc đẩy xã hội phát triển mạnh mẽ. Ngược lại, những tư tưởng bảo thủ, lạc hậu sẽ trở thành lực cản kìm hãm sự phát triển của xã hội.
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
