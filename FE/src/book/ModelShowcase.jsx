import { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Sparkles, Html } from "@react-three/drei";
import { useAtom } from "jotai";
import { Box3, Vector3 } from "three";
import { pageAtom, viewModeAtom, darkModeAtom } from "./UI";

// PRELOAD
useGLTF.preload("/models/bust_of_vladimir_lenin.glb");
useGLTF.preload("/models/globe.glb");
useGLTF.preload("/models/Marx.glb");
useGLTF.preload("/models/astrolabe_-_medieval_-_reconstruction.glb");
useGLTF.preload("/models/vladimir_lenin_portrait_monument.glb");
useGLTF.preload("/models/scales_of_justice.glb");
useGLTF.preload("/models/telescope.glb");

/* ══════════════════════════════════════════════
   GenericGLBShowcase — auto-scale + auto-center
   ══════════════════════════════════════════════ */
const GenericGLBShowcase = ({ url, targetSize = 0.8, positionOffset = [0, 0, 0], children }) => {
  const { scene } = useGLTF(url);
  const { clonedScene, normalizedScale, offset } = useMemo(() => {
    const cloned = scene.clone(true);
    const box = new Box3().setFromObject(cloned);
    const size = new Vector3();
    const center = new Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z);

    if (maxDim === 0) return { clonedScene: cloned, normalizedScale: 1, offset: [0, 0, 0] };

    const s = targetSize / maxDim;

    cloned.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = false;
        child.receiveShadow = false;
        if (child.material) {
          child.material.envMapIntensity = 0.6;
        }
        child.frustumCulled = true;
      }
    });

    return {
      clonedScene: cloned,
      normalizedScale: s,
      offset: [
        -center.x * s + positionOffset[0],
        -box.min.y * s + positionOffset[1],
        -center.z * s + positionOffset[2],
      ],
    };
  }, [scene, targetSize, positionOffset]);

  return (
    <group position={offset} scale={normalizedScale}>
      <primitive object={clonedScene} />
      {children}
    </group>
  );
};

/* ══════════════════════════════════════════════
   ShowcaseWrapper — scale in + auto-rotate
   ══════════════════════════════════════════════ */
const ShowcaseWrapper = ({ visible, children }) => {
  const ref = useRef();
  const prog = useRef(0);

  useFrame((_, delta) => {
    const target = visible ? 1 : 0;
    prog.current += (target - prog.current) * Math.min(1, delta * 3);
    if (Math.abs(prog.current - target) < 0.001) prog.current = target;

    if (ref.current) {
      ref.current.scale.setScalar(prog.current);
      if (prog.current > 0.1) {
        ref.current.rotation.y += delta * 0.25;
      }
    }
  });

  return (
    <group ref={ref} scale={0}>
      {children}
    </group>
  );
};

// Hotspot Component
const Hotspot = ({ position, label, info, visible = true }) => {
  const [hovered, setHovered] = useState(false);
  const [darkMode] = useAtom(darkModeAtom);

  if (!visible) return null;

  return (
    <Html position={position} center zIndexRange={[100, 0]}>
      <div 
        className="relative group cursor-pointer"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <div className={`w-4 h-4 rounded-full border-2 animate-pulse transition-colors ${darkMode ? 'bg-amber-400 border-amber-200 shadow-[0_0_15px_rgba(251,191,36,0.8)]' : 'bg-red-500 border-red-300 shadow-[0_0_10px_rgba(239,68,68,0.5)]'}`} />
        
        <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-48 p-3 rounded-lg text-sm shadow-xl transition-all duration-300 origin-bottom pointer-events-none
          ${hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
          ${darkMode ? 'bg-black/90 text-amber-50 border border-amber-900/50' : 'bg-white/95 text-stone-800 border border-stone-200'}`}
        >
          <div className="font-bold mb-1 font-serif">{label}</div>
          <div className={`text-xs ${darkMode ? 'text-stone-300' : 'text-stone-600'}`}>{info}</div>
        </div>
      </div>
    </Html>
  );
};

/* ══════════════════════════════════════════════
   ModelShowcase
   ══════════════════════════════════════════════ */
export const ModelShowcase = () => {
  const [page] = useAtom(pageAtom);
  const [viewMode] = useAtom(viewModeAtom);
  const [darkMode] = useAtom(darkModeAtom);
  const hasModel = page >= 1 && page <= 7 && viewMode === "showcase";

  const groupRef = useRef();
  const prog = useRef(0);

  useFrame((_, delta) => {
    const target = hasModel ? 1 : 0;
    prog.current += (target - prog.current) * Math.min(1, delta * 2.5);

    if (groupRef.current) {
      const p = prog.current;
      groupRef.current.position.y = 0.5 + p * 0.5; // Float the model nicely above the book without getting cut off
      groupRef.current.scale.setScalar(p > 0.02 ? p : 0);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.3, 0]}>
      {/* Spotlight */}
      <spotLight
        position={[0, 2.5, 1]}
        angle={0.5}
        penumbra={0.5}
        intensity={hasModel ? (darkMode ? 15 : 6) : 0}
        color="#fff8f0"
      />

      {/* Point light to highlight the statue face */}
      {hasModel && (
        <pointLight 
          position={[0, 0.5, 0.8]} 
          intensity={darkMode ? 3 : 1} 
          distance={3} 
          color="#ffffff" 
        />
      )}

      {/* Sparkles */}
      {hasModel && (
        <Sparkles
          count={20}
          scale={1.5}
          size={2}
          speed={0.3}
          color="#C5272D"
          opacity={0.2}
        />
      )}

      <ShowcaseWrapper visible={page === 1 && viewMode === "showcase"}>
        <GenericGLBShowcase url="/models/bust_of_vladimir_lenin.glb" targetSize={0.8}>
          <Hotspot 
            visible={page === 1 && viewMode === "showcase"}
            position={[0, 280, 150]} 
            label="Lênin (1870 - 1924)" 
            info="Nhà lý luận chính trị kiệt xuất, người phát triển học thuyết của Karl Marx trong thời đại đế quốc chủ nghĩa." 
          />
        </GenericGLBShowcase>
      </ShowcaseWrapper>

      <ShowcaseWrapper visible={page === 2 && viewMode === "showcase"}>
        <GenericGLBShowcase url="/models/globe.glb" targetSize={0.8} />
      </ShowcaseWrapper>

      <ShowcaseWrapper visible={page === 3 && viewMode === "showcase"}>
        <GenericGLBShowcase url="/models/Marx.glb" targetSize={1.2} positionOffset={[0, -0.2, 0]} />
      </ShowcaseWrapper>

      <ShowcaseWrapper visible={page === 4 && viewMode === "showcase"}>
        <GenericGLBShowcase url="/models/astrolabe_-_medieval_-_reconstruction.glb" targetSize={0.8} />
      </ShowcaseWrapper>

      <ShowcaseWrapper visible={page === 5 && viewMode === "showcase"}>
        <GenericGLBShowcase url="/models/vladimir_lenin_portrait_monument.glb" targetSize={0.8} />
      </ShowcaseWrapper>

      <ShowcaseWrapper visible={page === 6 && viewMode === "showcase"}>
        <GenericGLBShowcase url="/models/telescope.glb" targetSize={0.8}>
          <Hotspot 
            visible={page === 6 && viewMode === "showcase"}
            position={[0, 150, 0]} 
            label="Kính viễn vọng" 
            info="Biểu tượng của sự phát triển khoa học - kỹ thuật, đóng vai trò quan trọng trong việc hình thành ý thức xã hội và tri thức nhân loại." 
          />
        </GenericGLBShowcase>
      </ShowcaseWrapper>

      <ShowcaseWrapper visible={page === 7 && viewMode === "showcase"}>
        <GenericGLBShowcase url="/models/scales_of_justice.glb" targetSize={0.8}>
          <Hotspot 
            visible={page === 7 && viewMode === "showcase"}
            position={[0, 200, 0]} 
            label="Cán cân công lý" 
            info="Biểu tượng cho pháp quyền và đạo đức, là một trong những hình thái quan trọng của ý thức xã hội." 
          />
        </GenericGLBShowcase>
      </ShowcaseWrapper>
    </group>
  );
};
