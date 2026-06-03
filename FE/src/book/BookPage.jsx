import { Loader } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useState, useEffect } from "react";
import { useAtom } from "jotai";
import { Experience } from "./Experience";
import { UI, viewModeAtom, pageAtom, darkModeAtom } from "./UI";
import { IntroScreen } from "./IntroScreen";

export const BookPage = ({ skipIntro = false, initialViewMode = "showcase" }) => {
  const [isStarted, setIsStarted] = useState(skipIntro);
  const [, setViewMode] = useAtom(viewModeAtom);
  const [, setPage] = useAtom(pageAtom);
  const [darkMode] = useAtom(darkModeAtom);

  useEffect(() => {
    setViewMode(initialViewMode);
    setPage(0); // Always reset to cover page
  }, [initialViewMode, setViewMode, setPage]);

  return (
    <>
      {!isStarted && <IntroScreen onEnter={() => setIsStarted(true)} />}

      <div style={{ opacity: isStarted ? 1 : 0, backgroundColor: darkMode ? '#121212' : 'transparent', transition: 'background-color 1s ease, opacity 1s ease', width: '100%', height: '100vh', overflow: 'hidden', pointerEvents: isStarted ? 'auto' : 'none' }}>
        <UI />
        <Loader />
        <Canvas
          shadows={false}
          dpr={[1, 1.5]}
          camera={{
            position: [-0.5, 1, window.innerWidth > 800 ? 4 : 9],
            fov: 45,
          }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
          }}
          performance={{ min: 0.5 }}
        >
          <group position-y={0}>
            <Suspense fallback={null}>
              <Experience />
            </Suspense>
          </group>
        </Canvas>
      </div>
    </>
  );
};

