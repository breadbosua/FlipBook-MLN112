import { atom, useAtom } from "jotai";
import { useEffect } from "react";
import { ArrowLeft, Moon, Sun } from "lucide-react";

// ── State atoms ──
export const pageAtom = atom(0);
export const viewModeAtom = atom("showcase"); // "showcase" | "reading"
export const darkModeAtom = atom(false);

export const pages = [
  { front: "BiaDau.png", back: "1.1.mp4" },
  { front: "1.png", back: "1.2.png" },
  { front: "2.png", back: "1.3.png" },
  { front: "4.png", back: "1.4.png" },
  { front: "5.png", back: "1.5.png" },
  { front: "6.png", back: "1.6.png" },
  { front: "7.png", back: "1.7.jpg" },
  { front: "8.png", back: "1.8.png" },
  { front: "9.png", back: "1.9.png" },
  { front: "10.png", back: "1.10.jpg" },
  { front: "BiaCuoi.png", back: "BiaCuoi.png" },
];

const pageLabels = [
  "Bìa",
  "Trang 1",
  "Trang 2",
  "Trang 3",
  "Trang 4",
  "Trang 5",
  "Trang 6",
  "Trang 7",
  "Trang 8",
  "Trang 9",
  "Bìa sau",
];

const pageTitles = [
  null,

  null,
];

/* ── SVG Icons ── */
const ChevronLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const UI = ({ isMobile = false }) => {
  const [page, setPage] = useAtom(pageAtom);
  const [viewMode] = useAtom(viewModeAtom);
  const [darkMode, setDarkMode] = useAtom(darkModeAtom);

  useEffect(() => {
    const audio = new Audio("/audios/page-flip-01a.mp3");
    audio.play().catch(() => { });
  }, [page]);

  const totalPages = pages.length + 1; // includes "bia sau"
  const currentTitle = pageTitles[page] || null;

  const BackButton = () => (
    <>
      <div className="absolute top-4 left-4 md:top-10 md:left-12 z-50 pointer-events-auto">
        <a
          href="#"
          className="group flex items-center gap-2 md:gap-3 bg-[#F5E6D3]/80 backdrop-blur-md border border-[#C89B7B]/50 text-[#3E2723] px-3 md:px-5 py-2 md:py-2.5 rounded-full shadow-lg hover:bg-[#F5E6D3] hover:shadow-xl hover:border-[#C89B7B] transition-all duration-300"
        >
          <div className="bg-[#3E2723]/10 rounded-full p-1 group-hover:-translate-x-1 transition-transform">
            <ArrowLeft className="w-4 h-4 text-[#3E2723]" />
          </div>
          <span className="tracking-wide text-xs md:text-sm pr-1 md:pr-2 font-bold uppercase" style={{ fontFamily: 'Playfair Display, serif' }}>Trở về</span>
        </a>
      </div>

      <div className="absolute top-4 right-4 md:top-10 md:right-12 z-50 pointer-events-auto">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`flex items-center justify-center p-2.5 md:p-3 rounded-full shadow-lg transition-all duration-500 border
            ${darkMode ? 'bg-[#1a1a1a] text-[#F5E6D3] border-[#3E2723]' : 'bg-[#F5E6D3]/80 text-[#3E2723] border-[#C89B7B]/50 hover:bg-[#F5E6D3]'}`}
        >
          {darkMode ? <Sun className="w-4 h-4 md:w-5 md:h-5" /> : <Moon className="w-4 h-4 md:w-5 md:h-5" />}
        </button>
      </div>
    </>
  );

  if (viewMode === "showcase") {
    return (
      <>
        <BackButton />
        <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-end p-4 md:p-8 md:p-12">
          <div className="pointer-events-auto max-w-lg animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <h2
              className="text-3xl sm:text-4xl md:text-7xl font-bold mb-3 md:mb-4 tracking-wide drop-shadow-md"
              style={{ color: '#3E2723', fontFamily: 'Playfair Display, serif' }}
            >
              Triển Lãm <span className="text-[#B26644] italic">3D</span>
            </h2>
            <p
              className="text-sm sm:text-base md:text-xl mb-4 md:mb-8 font-medium drop-shadow-sm max-w-md"
              style={{ color: '#6D4C41', lineHeight: 1.8, fontFamily: 'Playfair Display, serif' }}
            >
              Khám phá các mô hình 3D trực quan về lý thuyết Tồn tại xã hội & Ý thức xã hội của Karl Marx.
            </p>
            <div className="flex gap-3 items-center">
              <div className="h-1.5 w-16 bg-[#B26644] rounded-full shadow-sm" />
              <div className="h-1.5 w-4 bg-[#C89B7B] rounded-full opacity-70" />
              <div className="h-1.5 w-4 bg-[#C89B7B] rounded-full opacity-40" />
            </div>
          </div>
        </div>

        {/* Lenin Image on the right */}
        <div className="pointer-events-none fixed bottom-[5vh] right-0 z-0 animate-in fade-in slide-in-from-right-12 duration-[1500ms]">
          <img
            src="/textures/lenin.png"
            alt="Lenin pointing"
            className="h-[28vh] sm:h-[34vh] md:h-[55vh] object-contain opacity-90 drop-shadow-2xl mix-blend-multiply origin-bottom-right"
            style={{ transform: isMobile ? 'translateX(10%) translateY(-2%)' : 'translateX(-5%) translateY(-5%)' }}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <BackButton />
      <div className="center-spotlight" />
      <div className="noise-overlay" />
      <div className="vignette-overlay" />

      <main className="pointer-events-none select-none z-10 fixed inset-0 flex justify-between flex-col">
        {/* ── Header ── */}
        <div className="pointer-events-auto flex items-start md:items-center justify-between px-4 md:px-8 pt-16 md:pt-24 gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center border border-[var(--gold-vintage)] bg-[var(--bg-vintage)]"
            >
              <span className="text-[var(--text-ink)] text-sm font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>M</span>
            </div>
            <div>
              <h1
                className="text-xs md:text-sm font-semibold tracking-wider uppercase"
                style={{ fontFamily: 'Playfair Display, serif', color: 'var(--text-ink)' }}
              >
                Karl Marx
              </h1>
              <p className="tracking-widest uppercase" style={{ color: 'var(--text-ink-muted)', fontSize: isMobile ? '9px' : '10px' }}>
                Ý Thức Xã Hội
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {currentTitle && !isMobile && (
              <div className="page-eyebrow hidden md:block">
                <span className="accent">{String(page).padStart(2, '0')}</span>
                <span style={{ margin: '0 6px', opacity: 0.3 }}>|</span>
                {currentTitle}
              </div>
            )}
          </div>
        </div>

        {/* ── Side Navigation Arrows ── */}
        <div className={`pointer-events-auto flex items-center justify-between absolute left-0 right-0 -translate-y-1/2 ${isMobile ? 'px-2 top-[46%]' : 'px-4 top-1/2'}`}>
          <button
            className="view-toggle"
            style={{
              padding: isMobile ? '8px' : '10px',
              opacity: page > 0 ? 1 : 0.3,
              pointerEvents: page > 0 ? 'auto' : 'none',
            }}
            onClick={() => setPage(Math.max(0, page - 1))}
          >
            <ChevronLeft />
          </button>
          <button
            className="view-toggle"
            style={{
              padding: isMobile ? '8px' : '10px',
              opacity: page < totalPages - 1 ? 1 : 0.3,
              pointerEvents: page < totalPages - 1 ? 'auto' : 'none',
            }}
            onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
          >
            <ChevronRight />
          </button>
        </div>

        <div className="w-full pointer-events-auto flex justify-center pb-3 md:pb-6 px-2">
          <div className="bg-[#F5E6D3] shadow-[0_8px_30px_rgba(62,39,35,0.25)] border-2 border-[#C89B7B] rounded-lg px-1.5 md:px-2 py-2 flex flex-col items-center gap-0 relative" style={{ maxWidth: isMobile ? '96vw' : '90vw' }}>
            {/* Vintage inner border effect */}
            <div className="absolute inset-1 border border-[#C89B7B]/40 rounded pointer-events-none"></div>

            <div className="flex items-center gap-1 overflow-x-auto px-1 scrollbar-hide relative z-10 max-w-full">
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  className={`shrink-0 px-3 md:px-5 py-2 text-[11px] md:text-[13px] font-bold tracking-widest rounded transition-all duration-300 ${index === page
                      ? "bg-[#3E2723] text-[#F5E6D3] shadow-inner"
                      : "text-[#6D4C41] hover:text-[#3E2723] hover:bg-[#C89B7B]/20"
                    }`}
                  style={{ fontFamily: 'Playfair Display, serif' }}
                  onClick={() => setPage(index)}
                >
                  {pageLabels[index]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

