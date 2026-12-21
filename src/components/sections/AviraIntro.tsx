import { useCallback, useEffect, useRef, useState } from "react";
import { MagneticButton } from "@/components/ui";

export default function AviraIntro({
  complete,
  isHeroReady,
  isBuildingCloseUp,
  onDone,
  onBuildingZoomChange,
  onOpenPrivateVisit,
}: {
  complete: boolean;
  isHeroReady: boolean;
  isBuildingCloseUp: boolean;
  onDone: () => void;
  onBuildingZoomChange?: (isZoomed: boolean) => void;
  onOpenPrivateVisit?: () => void;
}) {
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const completedRef = useRef(false);
  const [iframeSrc, setIframeSrc] = useState<string>();
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [wordsIn, setWordsIn] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !complete) return;
    let frame = 0;
    let triggered = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!triggered && entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          triggered = true;
          observer.disconnect();
          frame = requestAnimationFrame(() => {
            frame = requestAnimationFrame(() => setWordsIn(true));
          });
        }
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(section);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [complete]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (iframeSrc) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIframeSrc("/avira-intro.html?embedded=1&v=8");
          observer.disconnect();
        }
      },
      { rootMargin: "200% 0px", threshold: 0 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [iframeSrc]);

  useEffect(() => {
    completedRef.current = complete;
  }, [complete]);

  useEffect(() => {
    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onDone();
    };

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.type === "avira-scroll" && Number.isFinite(event.data.deltaY)) {
        window.scrollBy({ left: 0, top: event.data.deltaY, behavior: "instant" });
      } else if (event.data?.type === "avira-intro-skip") {
        frameRef.current?.contentWindow?.postMessage(
          { type: "avira-progress", progress: 1 },
          window.location.origin,
        );
        finish();
      } else if (event.data?.type === "avira-intro-complete") {
        finish();
      } else if (
        event.data?.type === "AVIRA_VIEW_CHANGE" &&
        typeof event.data.isCloseUp === "boolean"
      ) {
        onBuildingZoomChange?.(event.data.isCloseUp);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onDone, onBuildingZoomChange]);

  const syncProgress = useCallback(() => {
    const section = sectionRef.current;
    const contentWindow = frameRef.current?.contentWindow;
    if (!section || !contentWindow) return;
    if (completedRef.current) return;
    const rect = section.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight)));
    if (progress >= 1) {
      const end = Math.max(0, window.scrollY + rect.top + rect.height - window.innerHeight);
      if (window.scrollY > end) {
        window.scrollTo({ left: 0, top: end, behavior: "instant" });
      }
    }
    contentWindow.postMessage(
      { type: "avira-progress", progress },
      window.location.origin,
    );
  }, []);

  useEffect(() => {
    const onReady = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (
        event.source === frameRef.current?.contentWindow &&
        event.data?.type === "avira-intro-ready"
      ) {
        syncProgress();
      }
    };
    window.addEventListener("message", onReady);
    return () => window.removeEventListener("message", onReady);
  }, [syncProgress]);

  useEffect(() => {
    if (complete) return;
    let frame = 0;
    const sync = () => {
      frame = 0;
      syncProgress();
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [complete, syncProgress]);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Avira Heights construction time-lapse"
      className={
        complete
          ? "relative m-0 aspect-[2048/921] w-full bg-[#0D1512] p-0 max-md:portrait:aspect-auto max-md:portrait:h-[100dvh] max-md:portrait:w-screen max-md:portrait:max-w-full max-md:portrait:overflow-x-clip"
          : "relative m-0 h-[380svh] w-full bg-[#0D1512] p-0 max-md:portrait:min-h-[300vh] max-md:portrait:w-screen max-md:portrait:max-w-full max-md:portrait:overflow-x-clip"
      }
    >
      <div
        className={
          complete
          ? "absolute inset-0 w-full overflow-hidden bg-[#0D1512]"
          : "sticky top-0 h-[100vh] h-[100svh] h-[100dvh] w-full overflow-hidden bg-[#0D1512] max-md:portrait:sticky max-md:portrait:top-0 max-md:portrait:h-[100dvh] max-md:portrait:w-screen"
        }
      >
        <div
          aria-hidden="true"
          className={
            iframeLoaded
              ? "premium-iframe-skeleton is-loaded absolute inset-0 z-[1]"
              : "premium-iframe-skeleton absolute inset-0 z-[1]"
          }
        />
        <iframe
          ref={frameRef}
          src={iframeSrc || undefined}
          loading="lazy"
          onLoad={() => {
            setIframeLoaded(true);
            syncProgress();
          }}
          title="Avira Heights construction animation and interactive building viewer"
          style={{ transform: "translateZ(0)", backfaceVisibility: "hidden", willChange: "transform" }}
          className={
            iframeLoaded
              ? "h-full w-full translate-z-0 border-0 opacity-100 transition-opacity duration-500"
              : "h-full w-full translate-z-0 border-0 opacity-0"
          }
        />
        {complete && !isBuildingCloseUp && <>
        <style>{`
          .av-word.av-left{transform:translateX(620px)}
          .av-word.av-right{transform:translateX(-630px)}
          .av-fade,.av-shine{opacity:0}
          .av-in-view .av-word{transform:translateX(0);transition:transform 1.8s cubic-bezier(.16,1,.3,1) .2s}
          .av-in-view .av-word.av-late{transition-delay:.55s}
          .av-in-view .av-fade,.av-in-view .av-shine{opacity:1;transition:opacity .8s ease 1.6s}
          .av-phone{display:none}
          @media (max-width: 767px) and (orientation: portrait){
            .av-type,.av-land{display:none !important}
            .av-phone{display:flex;flex-direction:column;align-items:center;position:absolute;bottom:84px;left:50%;width:calc(100vw - 32px);max-width:340px;margin:0 auto;padding:30px 16px 15px;text-align:center;color:#F5F1E9;font-family:'Bodoni Moda',serif;background:transparent;text-shadow:0 2px 18px rgba(0,0,0,.6);pointer-events:none;z-index:20;will-change:transform,opacity}
            .av-phone .av-word{display:block;opacity:0;will-change:transform,opacity}
            .av-phone b.av-word{font-size:clamp(32px,9vw,44px);font-weight:500;line-height:1.05;letter-spacing:-.01em}
            .av-phone span.av-word{font-size:clamp(10px,2.8vw,13px);letter-spacing:.2em;color:#C1A274;margin-top:4px;font-family:'IBM Plex Mono',monospace}
            .av-in-view .av-phone{animation:avPhoneSplash 1.8s cubic-bezier(.16,1,.3,1) forwards}
            .av-in-view .av-phone .av-word{opacity:1}
            @keyframes avPhoneSplash{
              0%{opacity:0;visibility:visible;transform:translate(-50%,20px) scale(.96)}
              22.22%{opacity:1;visibility:visible;transform:translate(-50%,0) scale(1)}
              66.67%{opacity:1;visibility:visible;transform:translate(-50%,0) scale(1)}
              99.99%{opacity:0;visibility:visible;transform:translate(-50%,-40px) scale(1.08)}
              100%{opacity:0;visibility:hidden;transform:translate(-50%,-40px) scale(1.08)}
            }
          }
          @media (prefers-reduced-motion:reduce){
            .av-word.av-left,.av-word.av-right{transform:none;transition:none}
            .av-shine{display:none}
          }
        `}</style>
        <div className={wordsIn ? "av-words av-in-view" : "av-words"}>
        <svg className="av-type" viewBox="0 0 1366 609" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="avDusk" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#173a4f" />
              <stop offset=".55" stopColor="#4f4a55" />
              <stop offset="1" stopColor="#a86f4c" />
            </linearGradient>
            <mask id="avBehind" maskUnits="userSpaceOnUse" x="0" y="0" width="1366" height="609">
              <rect width="1366" height="609" fill="#fff" />
              <polygon fill="#000" points="596,43 762,43 762,53 753,56 753,73 776,75 776,414 778,424 835,425 835,439 828,441 828,492 580,492 580,420 595,414 582,398 582,77 606,72 606,55 596,52" />
            </mask>
            <clipPath id="avLeftSide"><rect x="0" y="0" width="679" height="609" /></clipPath>
            <clipPath id="avRightSide"><rect x="679" y="0" width="687" height="609" /></clipPath>
          </defs>
          <g mask="url(#avBehind)">
            <g clipPath="url(#avLeftSide)">
              <text className="av-word av-left" x="62" y="218" fontSize="142" textLength="548" lengthAdjust="spacingAndGlyphs" fill="url(#avDusk)">AVIRA</text>
            </g>
            <g clipPath="url(#avRightSide)">
              <text className="av-word av-right" x="752" y="284" fontSize="138" textLength="552" lengthAdjust="spacingAndGlyphs" fill="url(#avDusk)">ELEVATED</text>
            </g>
          </g>
          <text className="av-tag av-fade" x="338" y="262" textAnchor="middle" fontSize="26" fill="#173a4f">The Art of Elevated Living</text>
        </svg>
        <div className="av-phone" aria-hidden="true">
          <b className="av-word">AVIRA</b>
          <b className="av-word">ELEVATED</b>
          <span className="av-word">LIVING</span>
        </div>
        <svg className="av-land" viewBox="0 0 1366 609" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="avEarth" gradientUnits="userSpaceOnUse" x1="0" y1="330" x2="0" y2="425">
              <stop offset="0" stopColor="#fff8e6" />
              <stop offset=".6" stopColor="#ecd9ae" />
              <stop offset="1" stopColor="#6f6a3c" />
            </linearGradient>
            <filter id="avSoft" filterUnits="userSpaceOnUse" x="0" y="0" width="1366" height="609">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
            <mask id="avBuried" maskUnits="userSpaceOnUse" x="0" y="0" width="1366" height="609">
              <rect width="1366" height="609" fill="#fff" />
              <path filter="url(#avSoft)" fill="#000" d="M960 412 Q982 398 1005 410 Q1028 418 1050 398 Q1072 390 1092 408 Q1115 394 1138 411 Q1160 390 1185 405 Q1208 414 1228 396 Q1250 392 1270 410 V480 H960Z" />
            </mask>
          </defs>
          <g mask="url(#avBehind)">
            <g clipPath="url(#avRightSide)">
              <g mask="url(#avBuried)">
                <text className="av-word av-right av-late" x="868" y="420" fontSize="128" textLength="390" lengthAdjust="spacingAndGlyphs" fill="url(#avEarth)" opacity=".85" style={{ fontVariationSettings: "'opsz' 30" }}>LIVING</text>
              </g>
            </g>
          </g>
        </svg>
        </div>
        </>}
        {onOpenPrivateVisit && (
          <div className="pointer-events-none absolute inset-0 z-30 flex items-end justify-start p-6 sm:p-10 max-md:portrait:inset-auto max-md:portrait:left-1/2 max-md:portrait:bottom-[max(1.25rem,env(safe-area-inset-bottom))] max-md:portrait:w-max max-md:portrait:-translate-x-1/2 max-md:portrait:p-0">
            <div className="pointer-events-none flex w-[min(215px,calc(100vw-48px))] flex-col items-center">
            <MagneticButton
              data-private-viewing
              onClick={onOpenPrivateVisit}
              className={`rounded-full border border-[#C1A274]/40 bg-[#0D1512]/80 px-5 py-3.5 font-mono text-[8px] tracking-[.17em] text-[#F5F1E9] uppercase shadow-lg shadow-black/40 transition-[opacity,transform] duration-300 max-md:portrait:min-h-11 sm:px-6 sm:text-[9px] ${isHeroReady && !isBuildingCloseUp ? "translate-y-0 opacity-100 pointer-events-auto" : "pointer-events-none translate-y-4 opacity-0"}`}
            >
              <span aria-hidden="true" className="text-[#C1A274]">✦</span>
              Book Private Viewing
            </MagneticButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
