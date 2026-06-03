import { useRef, useEffect } from "react";
import { Environment, Float, OrbitControls, ContactShadows, Sparkles } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useAtom } from "jotai";
import * as THREE from "three";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Book } from "./Book";
import { ModelShowcase } from "./ModelShowcase";
import { PageParticles } from "./PageParticles";
import { viewModeAtom, pageAtom, darkModeAtom } from "./UI";

/* ── Camera target positions ── */
const SHOWCASE_POS = new THREE.Vector3(-0.4, 1.2, 3.5);
const READING_POS = new THREE.Vector3(0, 0.5, 3);
const MOBILE_READING_POS = new THREE.Vector3(0, 0.55, 4.2);
const SHOWCASE_LOOKAT = new THREE.Vector3(-0.4, 0.7, 0);
const READING_LOOKAT = new THREE.Vector3(0, -0.1, 0);
const MOBILE_READING_LOOKAT = new THREE.Vector3(0, -0.05, 0);

const CameraAnimator = ({ isMobile }) => {
  const { camera } = useThree();
  const [viewMode] = useAtom(viewModeAtom);
  const targetPos = useRef(new THREE.Vector3().copy(camera.position));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    const target = viewMode === "reading"
      ? (isMobile ? MOBILE_READING_POS : READING_POS)
      : SHOWCASE_POS;
    const lookAtTarget = viewMode === "reading"
      ? (isMobile ? MOBILE_READING_LOOKAT : READING_LOOKAT)
      : SHOWCASE_LOOKAT;

    // Smoothly interpolate position
    camera.position.lerp(target, THREE.MathUtils.smoothstep(delta * 4, 0, 1));

    // Smoothly interpolate lookAt
    targetLookAt.current.lerp(lookAtTarget, delta * 2);
    camera.lookAt(targetLookAt.current);
  });

  return null;
};

export const Experience = ({ isMobile = false }) => {
  const [viewMode] = useAtom(viewModeAtom);
  const [darkMode] = useAtom(darkModeAtom);

  return (
    <>
      <CameraAnimator isMobile={isMobile} />

      {/* Post-processing Effects */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={darkMode ? 1.0 : 2.0}
          mipmapBlur
          intensity={darkMode ? 1.2 : 0.1}
        />
      </EffectComposer>

      {/* Magical Floating Dust */}
      {viewMode === 'showcase' && (
        <Sparkles
          count={darkMode ? 400 : 250}
          scale={15}
          size={darkMode ? 3 : 2}
          speed={0.3}
          opacity={darkMode ? 0.8 : 0.5}
          color="#FFEAC4"
        />
      )}

      {/* Book */}
      <Float
        rotation-x={viewMode === 'reading' ? 0 : -Math.PI / 6}
        floatIntensity={viewMode === 'reading' ? (isMobile ? 0.05 : 0.2) : 1.5}
        speed={viewMode === 'reading' ? (isMobile ? 0.25 : 0.5) : 2}
        rotationIntensity={viewMode === 'reading' ? (isMobile ? 0.02 : 0.1) : 0.5}
      >
        <Book isMobile={isMobile} />
        <PageParticles />
      </Float>

      {/* Model showcase — preloaded */}
      <ModelShowcase />

      {/* OrbitControls — xoay, zoom, kéo tự do */}
      <OrbitControls
        makeDefault
        minDistance={isMobile ? 3.5 : 2}
        maxDistance={isMobile ? 8 : 12}
        enablePan={false}
        enableZoom={viewMode !== 'reading'}
        enableRotate={true}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={isMobile ? Math.PI / 5 : Math.PI / 6}
        enableDamping={true}
        dampingFactor={0.05}
        autoRotate={viewMode === 'showcase'}
        autoRotateSpeed={0.5}
      />

      {/* Ambient environment */}
      <Environment preset="apartment" environmentIntensity={darkMode ? 0.2 : 0.5} />

      {/* Lights */}
      <spotLight
        position={[5, 10, 5]}
        intensity={darkMode ? 6.0 : 0.8}
        angle={0.3}
        penumbra={1}
        castShadow={false}
      />

      <pointLight position={[-5, 5, -5]} intensity={darkMode ? 0.5 : 0.4} color="#ffbbaa" />
      <ambientLight intensity={darkMode ? 0.4 : 0.6} />

      {/* ContactShadows */}
      <ContactShadows
        position={[0, isMobile ? -1.2 : -1.5, 0]}
        opacity={0.3}
        scale={isMobile ? 11 : 15}
        blur={2}
        far={4.5}
        color="#1a1008"
      />
    </>
  );
};

