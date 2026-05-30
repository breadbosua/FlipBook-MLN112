import React, { useRef, useState, useMemo, useEffect, Suspense } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float, useCursor } from '@react-three/drei';
import * as THREE from 'three';

const PageMesh = React.forwardRef(({ position, frontContent, backContent, color = "#F9F4EE" }, ref) => (
  <group position={position} ref={ref}>
    <mesh position={[1.8, 0, 0]}>
      <boxGeometry args={[3.6, 0.01, 4.8]} />
      <meshStandardMaterial color={color} roughness={0.9} />

      {/* Mặt trước của trang giấy (X: trái phải, Y: lên xuống trang, Z: độ nhô ra) */}
      <group position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        {frontContent}
      </group>

      {/* Mặt sau của trang giấy */}
      <group position={[0, -0.006, 0]} rotation={[Math.PI / 2, Math.PI, 0]}>
        {backContent}
      </group>
    </mesh>
  </group>
));

const Book3D = () => {
  const [hovered, setHovered] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  useCursor(hovered);

  const coverRef = useRef();
  const page1Ref = useRef();
  const page2Ref = useRef();
  const page3Ref = useRef();

  const [coverTex, setCoverTex] = useState(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous'); // Tránh lỗi CORS

    // Tải ảnh bìa (thử đuôi png trước, sau đó jpg)
    loader.load(
      '/cover.png',
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        setCoverTex(tex);
      },
      undefined,
      () => {
        loader.load(
          '/cover.jpg',
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            setCoverTex(tex);
          },
          undefined,
          () => {
            // Fallback nếu người dùng chưa tạo file cover trong public
            loader.load('https://images.unsplash.com/photo-1544928147-79a2dbc1f389?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', (tex) => {
              tex.colorSpace = THREE.SRGBColorSpace;
              setCoverTex(tex);
            });
          }
        );
      }
    );
  }, []);

  const coverMaterials = useMemo(() => {
    const defaultColor = '#B26644';
    if (!coverTex) return new THREE.MeshStandardMaterial({ color: defaultColor });
    return [
      new THREE.MeshStandardMaterial({ color: defaultColor }),
      new THREE.MeshStandardMaterial({ color: defaultColor }),
      new THREE.MeshStandardMaterial({ color: '#ffffff', map: coverTex, roughness: 0.3 }), // Mặt trên (bìa trước)
      new THREE.MeshStandardMaterial({ color: '#8D4B2D' }), // Mặt dưới (bìa trong)
      new THREE.MeshStandardMaterial({ color: defaultColor }),
      new THREE.MeshStandardMaterial({ color: defaultColor })
    ];
  }, [coverTex]);

  useFrame((state, delta) => {
    const damp = THREE.MathUtils.damp;
    if (coverRef.current) coverRef.current.rotation.z = damp(coverRef.current.rotation.z, currentPage > 0 ? Math.PI / 1.15 : 0, 4, delta);
    if (page1Ref.current) page1Ref.current.rotation.z = damp(page1Ref.current.rotation.z, currentPage > 1 ? Math.PI / 1.17 : 0, 4, delta);
    if (page2Ref.current) page2Ref.current.rotation.z = damp(page2Ref.current.rotation.z, currentPage > 2 ? Math.PI / 1.19 : 0, 4, delta);
    if (page3Ref.current) page3Ref.current.rotation.z = damp(page3Ref.current.rotation.z, currentPage > 3 ? Math.PI / 1.21 : 0, 4, delta);
  });

  const handleClick = (e) => {
    e.stopPropagation();
    setCurrentPage((prev) => (prev + 1) % 5);
  };

  return (
    <group
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={handleClick}
      position={[0, -0.5, 0]}
      rotation={[Math.PI / 6, -Math.PI / 5, 0]}
    >
      {/* Bìa sau */}
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[4, 0.1, 5]} />
        <meshStandardMaterial color="#6D321A" roughness={0.9} />
      </mesh>

      {/* Lõi giấy tĩnh */}
      <mesh position={[0.1, 0.1, 0]}>
        <boxGeometry args={[3.8, 0.4, 4.8]} />
        <meshStandardMaterial color="#FDFBF7" roughness={1} />
        <Text position={[0.1, 0.21, -0.5]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.3} color="#B26644" fontWeight="bold">
          HẾT CHƯƠNG 7
        </Text>
        <Text position={[0.1, 0.21, 0.2]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.15} color="#3E2723">
          Chúc các bạn học tốt!
        </Text>
      </mesh>

      {/* Gáy sách */}
      <mesh position={[-1.9, 0.1, 0]}>
        <boxGeometry args={[0.2, 0.6, 5]} />
        <meshStandardMaterial color="#8D4B2D" roughness={0.7} />
      </mesh>

      {/* --- CÁC TRANG CÓ THỂ LẬT --- */}

      <PageMesh
        ref={page3Ref} position={[-1.8, 0.31, 0]}
        frontContent={
          <>
            <Text position={[0, 1.5, 0]} fontSize={0.25} color="#B26644" fontWeight="bold">MỐI QUAN HỆ BIỆN CHỨNG</Text>
            <Text position={[0, 0.5, 0]} fontSize={0.14} color="#3E2723" maxWidth={3} textAlign="center">
              1. Tồn tại xã hội quyết định ý thức xã hội.
            </Text>
            <Text position={[0, -0.5, 0]} fontSize={0.14} color="#3E2723" maxWidth={3} textAlign="center">
              2. Ý thức xã hội có tính độc lập tương đối và tác động ngược trở lại tồn tại xã hội.
            </Text>
          </>
        }
        backContent={
          <Text position={[0, 0, 0]} fontSize={0.15} color="#3E2723" maxWidth={2.8} textAlign="center">
            Tính độc lập tương đối: Lạc hậu, Vượt trước, Kế thừa, Tác động qua lại và Tác động thực tiễn.
          </Text>
        }
      />

      <PageMesh
        ref={page2Ref} position={[-1.8, 0.32, 0]}
        frontContent={
          <>
            <Text position={[0, 1.5, 0]} fontSize={0.3} color="#B26644" fontWeight="bold">TỒN TẠI XÃ HỘI</Text>
            <Text position={[0, 0.2, 0]} fontSize={0.16} color="#3E2723" maxWidth={3} textAlign="justify">
              Là toàn bộ sinh hoạt vật chất và những điều kiện khách quan quy định sự sinh tồn, phát triển của xã hội. Bao gồm: Điều kiện tự nhiên, dân cư và Phương thức sản xuất.
            </Text>
          </>
        }
        backContent={
          <>
            <Text position={[0, 1.5, 0]} fontSize={0.3} color="#B26644" fontWeight="bold">Ý THỨC XÃ HỘI</Text>
            <Text position={[0, 0.2, 0]} fontSize={0.16} color="#3E2723" maxWidth={3} textAlign="justify">
              Phương diện tinh thần của xã hội, nảy sinh từ tồn tại xã hội. Bao gồm các hình thái: Chính trị, pháp quyền, tôn giáo, đạo đức, khoa học...
            </Text>
          </>
        }
      />

      <PageMesh
        ref={page1Ref} position={[-1.8, 0.33, 0]}
        frontContent={
          <>
            <Text position={[0, 1.5, 0]} fontSize={0.35} color="#B26644" fontWeight="bold">MỤC LỤC</Text>
            <Text position={[0, 0.5, 0]} fontSize={0.18} color="#3E2723">1. Khái niệm Tồn tại XH & Ý thức XH</Text>
            <Text position={[0, 0, 0]} fontSize={0.18} color="#3E2723">2. Mối quan hệ Biện chứng</Text>
            <Text position={[0, -0.5, 0]} fontSize={0.18} color="#3E2723">3. Định hướng Việt Nam</Text>
          </>
        }
        backContent={
          <Text position={[0, 0, 0]} fontSize={0.2} color="#B26644" maxWidth={2.8} textAlign="center" fontStyle="italic">
            "Không có thực tiễn, lý luận chỉ là sáo rỗng."
          </Text>
        }
      />

      {/* Bìa trước */}
      <group position={[-1.9, 0.35, 0]} ref={coverRef}>
        <mesh position={[1.9, 0, 0]} material={coverMaterials}>
          <boxGeometry args={[4, 0.05, 5]} />

          <Text
            position={[0, 0.03, -1.8]}
            rotation={[-Math.PI / 2, 0, 0]}
            fontSize={0.25}
            color="#ffffff"
            fontWeight="bold"
            maxWidth={3.5}
            textAlign="center"
          >
            GIÁO TRÌNH TRIẾT HỌC
          </Text>
        </mesh>
      </group>
    </group>
  );
};

const Hero = () => {
  const container = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from('.hero-text', {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    }).from('.hero-book-canvas', {
      scale: 0.9,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out'
    }, "-=0.8");
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full flex flex-col-reverse lg:flex-row items-stretch bg-[#FDFBF7] overflow-hidden">
      <div className="w-full lg:w-[55%] flex flex-col justify-center px-6 md:px-12 lg:px-24 py-16 lg:py-28 z-10 bg-gradient-to-br from-[#FDFBF7] via-[#FDFBF7] to-[#F5E6D3]">
        <h4 className="hero-text font-sans text-sm font-bold text-[#B26644] uppercase tracking-widest mb-4">Hệ Thống Kiến Thức</h4>
        <h2 className="hero-text font-serif text-[2.5rem] md:text-5xl lg:text-[4rem] font-bold text-[#3E2723] leading-[1.1] mb-6 md:mb-8">
          Ý THỨC XÃ HỘI
        </h2>
        <p className="hero-text font-sans text-lg md:text-xl text-[#6D4C41] mb-8 md:mb-10 max-w-lg leading-relaxed">
          Khám phá Tồn tại xã hội, Ý thức xã hội và mối quan hệ biện chứng quy định sự phát triển của nền tảng tinh thần xã hội.
        </p>
        <div className="hero-text flex gap-4">
          <a href="#khai-niem" className="inline-block bg-[#C89B7B] text-white font-sans font-semibold text-[17px] px-8 py-3.5 rounded-full hover:bg-[#B88A68] transition-all transform hover:-translate-y-0.5 shadow-md">
            Bắt đầu học ngay
          </a>
        </div>
      </div>

      <div className="hero-book-canvas w-full lg:w-[45%] h-[450px] md:h-[550px] lg:h-auto relative z-0 flex items-center justify-center bg-[#FDFBF7] cursor-grab active:cursor-grabbing">
        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#FDFBF7] via-transparent to-transparent h-32 w-full lg:h-full lg:w-48 z-10 bottom-0 lg:left-0 pointer-events-none"></div>

        <Canvas camera={{ position: [0, 5, 8], fov: 40 }} className="w-full h-full outline-none">
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 10, 5]} intensity={2.5} color="#FDFBF7" />
          <directionalLight position={[-10, 5, -5]} intensity={1} color="#C89B7B" />
          <Suspense fallback={null}>
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
              <Book3D />
            </Float>
          </Suspense>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 1.5} minPolarAngle={Math.PI / 6} />
        </Canvas>


      </div>
    </section>
  );
};
export default Hero;
