import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { useScrolled } from "@/lib/hooks";
import { Nav, Footer } from "@/components/layout";
import {
  AviraIntro,
  Philosophy,
  Residences,
  Architecture,
  Amenities,
  Location,
  Interlude,
  Gallery,
  Enquiry,
} from "@/components/sections";
import { EnquiryModal, PrivateVisitModal, ResidenceFinder } from "@/components/modals";
import { ErrorBoundary } from "@/components/ui";

type EnquiryState = { open: boolean; context?: string };

export default function App() {
  const [introDone, setIntroDone] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [enquiry, setEnquiry] = useState<EnquiryState>({ open: false });
  const [finderOpen, setFinderOpen] = useState(false);
  const [isPrivateVisitOpen, setIsPrivateVisitOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [isBuildingCloseUp, setIsBuildingCloseUp] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);
  const pageScrollStylesRef = useRef<{
    overflow: string;
    overflowAnchor: string;
    scrollBehavior: string;
  } | null>(null);
  const handoffTimerRef = useRef<number | null>(null);
  const showMobileCta = useScrolled(520);
  const showDesktopCta = useScrolled(1100);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { rootMargin: "0px 0px -12% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const openEnquiry = useCallback((context?: string) => {
    setEnquiry({ open: true, context });
  }, []);
  const closeEnquiry = useCallback(() => setEnquiry({ open: false }), []);
  const openPrivateVisit = useCallback(() => setIsPrivateVisitOpen(true), []);
  const closePrivateVisit = useCallback(() => setIsPrivateVisitOpen(false), []);
  const openFinder = useCallback(() => setFinderOpen(true), []);
  const closeFinder = useCallback(() => setFinderOpen(false), []);
  const finishIntro = useCallback(() => {
    const root = document.documentElement;
    pageScrollStylesRef.current = {
      overflow: root.style.overflow,
      overflowAnchor: root.style.overflowAnchor,
      scrollBehavior: root.style.scrollBehavior,
    };
    root.style.scrollBehavior = "auto";
    window.scrollTo({ left: 0, top: 0, behavior: "instant" });
    root.style.overflow = "hidden";
    root.style.overflowAnchor = "none";
    setIntroDone(true);
  }, []);

  useEffect(() => {
    if (!introDone) return;
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ left: 0, top: 0, behavior: "instant" });
      handoffTimerRef.current = window.setTimeout(() => {
        const styles = pageScrollStylesRef.current;
        if (styles) {
          document.documentElement.style.overflow = styles.overflow;
          document.documentElement.style.overflowAnchor = styles.overflowAnchor;
          document.documentElement.style.scrollBehavior = styles.scrollBehavior;
          pageScrollStylesRef.current = null;
        }
        handoffTimerRef.current = null;
      }, 500);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      if (handoffTimerRef.current !== null) {
        window.clearTimeout(handoffTimerRef.current);
        handoffTimerRef.current = null;
      }
    };
  }, [introDone]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const scrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ left: 0, top: 0, behavior: "instant" });
    root.style.scrollBehavior = scrollBehavior;
  }, []);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [introDone]);

  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;

    const prepareLazyImages = () => {
      const images = root.querySelectorAll<HTMLImageElement>('img[loading="lazy"]:not(.premium-image-loading):not(.premium-image-ready)');
      images.forEach((image) => {
        image.classList.add("premium-image-loading");
        const reveal = () => {
          image.classList.add("premium-image-ready");
        };
        const fail = () => {
          image.classList.remove("premium-image-loading");
          image.classList.remove("premium-image-ready");
          image.style.opacity = "1";
          image.style.filter = "none";
        };
        if (image.complete) reveal();
        else {
          image.addEventListener("load", reveal, { once: true });
          image.addEventListener("error", fail, { once: true });
        }
      });
    };

    prepareLazyImages();
    const observer = new MutationObserver(prepareLazyImages);
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grain relative bg-ivory">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:bg-gold focus:px-4 focus:py-3 focus:text-[10px] focus:tracking-[0.2em] focus:text-ink focus:uppercase"
      >
        Skip to content
      </a>

      <ErrorBoundary>
        <AviraIntro
          complete={introDone}
          isHeroReady={introDone && heroVisible}
          isBuildingCloseUp={isBuildingCloseUp}
          onDone={finishIntro}
          onBuildingZoomChange={setIsBuildingCloseUp}
          onOpenPrivateVisit={openPrivateVisit}
        />
      </ErrorBoundary>

      {introDone && (
        <div
          className={cn(
            "pointer-events-auto fixed inset-x-0 top-0 z-[60] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            isBuildingCloseUp
              ? "-translate-y-full opacity-0 pointer-events-none"
              : "translate-y-0 opacity-100",
          )}
        >
          <Nav
            showSectionLinks={!heroVisible}
            onEnquire={openEnquiry}
            onFinder={openFinder}
            onPrivateVisit={openPrivateVisit}
          />
        </div>
      )}

      <main id="main">
        <Philosophy />
        <Residences onEnquire={openEnquiry} onFinder={openFinder} />
        <Architecture onEnquire={openEnquiry} />
        <Amenities onEnquire={openEnquiry} />
        <Location onEnquire={openEnquiry} />
        <Interlude onEnquire={openEnquiry} />
        <ErrorBoundary>
          <Gallery onEnquire={openEnquiry} />
        </ErrorBoundary>
        <Enquiry />
      </main>

      <Footer onEnquire={openEnquiry} footerRef={footerRef} />

      <EnquiryModal open={enquiry.open} context={enquiry.context} onClose={closeEnquiry} />
      <PrivateVisitModal isOpen={isPrivateVisitOpen} onClose={closePrivateVisit} />
      <ErrorBoundary>
        <ResidenceFinder
          open={finderOpen}
          onClose={closeFinder}
          onEnquire={openEnquiry}
        />
      </ErrorBoundary>

      {/* Desktop concierge */}
      <button
        type="button"
        onClick={() => openEnquiry("Private viewing")}
        className={cn(
          "group fixed right-7 bottom-7 z-[45] hidden items-center gap-3 rounded-full border border-gold/50 bg-gold px-5 py-3.5 text-[9px] font-semibold tracking-[0.2em] text-ink uppercase shadow-[0_18px_50px_-18px_rgba(14,22,19,0.7)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ivory lg:flex",
          showDesktopCta && !heroVisible && !enquiry.open && !finderOpen && !footerVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/50" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
        </span>
        Plan a private visit
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      </button>

      {/* Mobile sticky enquiry bar */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-[45] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          showMobileCta && !heroVisible && !enquiry.open && !finderOpen && !footerVisible
            ? "translate-y-0"
            : "translate-y-full",
        )}
      >
        <div className="flex items-center justify-between gap-3 border-t border-ink/10 bg-ivory/95 px-4 py-3 shadow-[0_-18px_40px_-24px_rgba(14,22,19,0.5)] backdrop-blur-xl">
          <div className="min-w-0">
            <p className="text-[7px] tracking-[0.22em] text-ink/40 uppercase">
              3 &amp; 4 bedroom · From
            </p>
            <p className="font-display text-[1.35rem] leading-tight text-ink">
              ₹3.45 Cr<span className="text-[9px] text-ink/40">*</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEnquiry("Private viewing")}
            className="group flex min-h-11 shrink-0 items-center gap-3 bg-ink px-5 py-3.5 text-[9px] font-semibold tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-gold hover:text-ink"
          >
            Enquire
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
