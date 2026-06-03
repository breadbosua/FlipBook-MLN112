import { Loader } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useState, useEffect } from "react";
import { useAtom } from "jotai";
import { Experience } from "./Experience";
import { UI, viewModeAtom, pageAtom, darkModeAtom } from "./UI";
import { IntroScreen } from "./IntroScreen";

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile;
};

export const BookPage = ({ skipIntro = false, initialViewMode = "showcase" }) => {
  const [isStarted, setIsStarted] = useState(skipIntro);
  const [, setViewMode] = useAtom(viewModeAtom);
  const [, setPage] = useAtom(pageAtom);
  const [darkMode] = useAtom(darkModeAtom);
  const isMobile = useIsMobile();

  useEffect(() => {
    setViewMode(initialViewMode);
    setPage(0); // Always reset to cover page
  }, [initialViewMode, setViewMode, setPage]);

  return (
    <>
      {!isStarted && <IntroScreen onEnter={() => setIsStarted(true)} />}

      <div style={{ opacity: isStarted ? 1 : 0, backgroundColor: darkMode ? '#121212' : 'transparent', transition: 'background-color 1s ease, opacity 1s ease', width: '100%', height: '100dvh', overflow: 'hidden', pointerEvents: isStarted ? 'auto' : 'none' }}>
        <UI isMobile={isMobile} />
        <Loader />
        <Canvas
          className="touch-none"
          shadows={false}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{
            position: isMobile ? [0, 0.95, 5.8] : [-0.5, 1, 4],
            fov: isMobile ? 52 : 45,
          }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
          }}
          performance={{ min: 0.5 }}
        >
          <group position-y={0}>
            <Suspense fallback={null}>
              <Experience isMobile={isMobile} />
            </Suspense>
          </group>
        </Canvas>
      </div>
    </>
  );
};

