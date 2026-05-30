import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, ContactShadows, Environment } from '@react-three/drei';
import { Book3D } from './Book3DModel';
import { ArrowLeft, MousePointer2, Rotate3D } from 'lucide-react';

const FlipBookPage = () => {
  return (
    <div className="w-full h-screen relative overflow-hidden flex flex-col bg-[#110B09]">
      {/* --- BACKGROUND EFFECTS --- */}
      {/* Vùng sáng nhẹ ở giữa (Vignette) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#3E2723_0%,_#110B09_90%)] opacity-80 pointer-events-none"></div>
      
      {/* Lớp Texture hạt Noise tạo cảm giác điện ảnh (Cinematic) */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>

      {/* --- UI ELEMENTS --- */}
      {/* Nút Quay lại - Thiết kế Glassmorphism */}
      <div className="absolute top-8 left-8 z-50">
        <a 
          href="#" 
          className="group flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/10 text-white/90 px-5 py-2.5 rounded-full font-medium shadow-2xl hover:bg-white/20 hover:text-white hover:border-white/30 transition-all duration-300"
        >
          <div className="bg-white/10 rounded-full p-1.5 group-hover:-translate-x-1 transition-transform">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="tracking-wide text-sm font-sans pr-2">Trở về</span>
        </a>
      </div>
      
      {/* Hướng dẫn tương tác - Bảng điều khiển lơ lửng */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 flex flex-col sm:flex-row gap-4">
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 text-white/80 px-6 py-3.5 rounded-2xl shadow-2xl pointer-events-none flex items-center gap-3">
          <div className="bg-gradient-to-br from-[#C89B7B] to-[#B26644] p-2 rounded-xl text-white shadow-lg">
            <MousePointer2 className="w-4 h-4" />
          </div>
          <span className="text-sm font-sans font-medium tracking-wide">Nhấn vào sách để lật trang</span>
        </div>
        
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 text-white/80 px-6 py-3.5 rounded-2xl shadow-2xl pointer-events-none flex items-center gap-3">
          <div className="bg-gradient-to-br from-[#C89B7B] to-[#B26644] p-2 rounded-xl text-white shadow-lg">
            <Rotate3D className="w-4 h-4" />
          </div>
          <span className="text-sm font-sans font-medium tracking-wide">Kéo chuột để xoay 360°</span>
        </div>
      </div>

      {/* --- 3D CANVAS --- */}
      <div className="flex-1 w-full h-full cursor-grab active:cursor-grabbing relative z-10">
        <Canvas camera={{ position: [0, 6, 12], fov: 35 }} className="w-full h-full outline-none">
          {/* Môi trường phản chiếu giúp vật liệu sách bóng bẩy, chân thực hơn */}
          <Environment preset="city" />
          
          {/* Ánh sáng Studio chuyên nghiệp */}
          <ambientLight intensity={0.8} />
          <spotLight position={[0, 15, 10]} intensity={2.5} color="#FDFBF7" penumbra={1} angle={0.6} />
          <spotLight position={[-10, 5, -5]} intensity={2} color="#C89B7B" penumbra={1} />
          <spotLight position={[10, -5, 5]} intensity={1.5} color="#8D4B2D" penumbra={1} />
          
          <Suspense fallback={null}>
            <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.6}>
              <group scale={1.25} position={[0, 0.5, 0]}>
                <Book3D />
              </group>
            </Float>
            
            {/* Đổ bóng ảo cực mịn xuống "mặt đất" vô hình */}
            <ContactShadows position={[0, -2.5, 0]} opacity={0.7} scale={15} blur={2.5} far={4} color="#000000" />
          </Suspense>
          
          {/* Cấu hình Camera mượt mà */}
          <OrbitControls 
            enableZoom={true} 
            minDistance={6}
            maxDistance={15}
            autoRotate={false} 
            maxPolarAngle={Math.PI / 1.5} 
            minPolarAngle={Math.PI / 6} 
            enableDamping={true}
            dampingFactor={0.05}
          />
        </Canvas>
      </div>
    </div>
  );
};

export default FlipBookPage;
