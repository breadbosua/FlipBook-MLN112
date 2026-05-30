import React, { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { useAtom } from 'jotai';
import { pageAtom, viewModeAtom, pages } from '../book/UI';

export const PageMesh = React.forwardRef(({ position, frontContent, backContent, color = "#F9F4EE" }, ref) => {
  return (
    <group position={position} ref={ref}>
      <mesh position={[1.8, 0, 0]}>
        <boxGeometry args={[3.6, 0.01, 4.8]} />
        <meshStandardMaterial color={color} roughness={0.9} />

        <group position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          {frontContent}
        </group>

        <group position={[0, -0.006, 0]} rotation={[Math.PI / 2, Math.PI, 0]}>
          {backContent}
        </group>
      </mesh>
    </group>
  );
});

export const Book3D = ({ onBookClick }) => {
  const [hovered, setHovered] = React.useState(false);
  useCursor(hovered);
  const [page, setPage] = useAtom(pageAtom);
  const [, setViewMode] = useAtom(viewModeAtom);

  const coverRef = useRef();
  const page1Ref = useRef();
  const page2Ref = useRef();
  const page3Ref = useRef();

  const [coverTex, setCoverTex] = useState(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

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
    const insideColor = '#8D4B2D';

    if (!coverTex) return new THREE.MeshStandardMaterial({ color: defaultColor });
    return [
      new THREE.MeshStandardMaterial({ color: defaultColor }),
      new THREE.MeshStandardMaterial({ color: defaultColor }),
      new THREE.MeshStandardMaterial({ color: '#ffffff', map: coverTex, roughness: 0.3 }),
      new THREE.MeshStandardMaterial({ color: insideColor }),
      new THREE.MeshStandardMaterial({ color: defaultColor }),
      new THREE.MeshStandardMaterial({ color: defaultColor })
    ];
  }, [coverTex]);

  useFrame((state, delta) => {
    const damp = THREE.MathUtils.damp;
    // Map global `page` atom to the local book pages (0..4)
    const localPage = Math.min(page, 4);
    if (coverRef.current) coverRef.current.rotation.z = damp(coverRef.current.rotation.z, localPage > 0 ? Math.PI / 1.15 : 0, 4, delta);
    if (page1Ref.current) page1Ref.current.rotation.z = damp(page1Ref.current.rotation.z, localPage > 1 ? Math.PI / 1.17 : 0, 4, delta);
    if (page2Ref.current) page2Ref.current.rotation.z = damp(page2Ref.current.rotation.z, localPage > 2 ? Math.PI / 1.19 : 0, 4, delta);
    if (page3Ref.current) page3Ref.current.rotation.z = damp(page3Ref.current.rotation.z, localPage > 3 ? Math.PI / 1.21 : 0, 4, delta);
  });

  const handleClick = (e) => {
    e.stopPropagation();
    // Switch to showcase view and advance the global page index.
    setViewMode('showcase');
    setPage((prev) => {
      const next = (prev + 1) % (pages.length + 1); // cycle through all possible pages
      return next;
    });
    if (typeof onBookClick === 'function') onBookClick();
  };

  return (
    <group
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={handleClick}
      position={[0, -0.5, 0]}
      rotation={[Math.PI / 6, -Math.PI / 5, 0]}
    >
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[4, 0.1, 5]} />
        <meshStandardMaterial color="#6D321A" roughness={0.9} />
      </mesh>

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

      <mesh position={[-1.9, 0.1, 0]}>
        <boxGeometry args={[0.2, 0.6, 5]} />
        <meshStandardMaterial color="#8D4B2D" roughness={0.7} />
      </mesh>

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
