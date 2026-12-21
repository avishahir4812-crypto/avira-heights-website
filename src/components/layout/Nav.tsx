import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Phone, Sparkles, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { useActiveSection, useLockBody, useScrollProgressRef, useScrolled } from "@/lib/hooks";
import { navLinks, project } from "@/data/content";
import { Logo } from "@/components/ui";

const sectionIds = navLinks.map((link) => link.id);
const mobileNavLinks = [
  { label: "Residences", href: "#residences", id: "residences" },
  { label: "Amenities", href: "#amenities", id: "amenities" },
  { label: "Penthouses", href: "#residences", id: "penthouses" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Location", href: "#location", id: "location" },
];

export default function Nav({
  onEnquire,
  onFinder,
  onPrivateVisit,
  showSectionLinks,
  transparent = false,
}: {
  onEnquire: () => void;
  onFinder: () => void;
  onPrivateVisit: () => void;
  showSectionLinks: boolean;
  transparent?: boolean;
}) {
  const scrolled = useScrolled(70);
  const lightHeader = scrolled && !transparent;
  const progressRef = useScrollProgressRef<HTMLDivElement>();
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const finderTimerRef = useRef<number | null>(null);
  const enquiryTimerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (finderTimerRef.current !== null) window.clearTimeout(finderTimerRef.current);
    if (enquiryTimerRef.current !== null) window.clearTimeout(enquiryTimerRef.current);
  }, []);
  const heroTextShadow = !lightHeader && !menuOpen
    ? "0 1px 8px rgba(0, 0, 0, 0.45)"
    : undefined;
  useLockBody(menuOpen);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-transparent">
        <div
          ref={progressRef}
          className="h-full origin-left bg-gradient-to-r from-gold/50 to-gold-2 transition-transform duration-150 ease-out"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <header
        style={{ textShadow: heroTextShadow }}
        className={cn(
          "pointer-events-auto fixed inset-x-0 top-0 z-[60] max-lg:z-[9999] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          menuOpen
            ? "border-b border-ivory/10 bg-ink text-ivory"
            : lightHeader
              ? "border-b border-ink/10 bg-ivory/92 text-ink shadow-[0_18px_50px_-30px_rgba(14,22,19,0.45)] backdrop-blur-xl"
              : "border-b border-ivory/10 bg-transparent text-[#ffe39a]",
        )}
      >
        <div className="shell relative flex items-center justify-between gap-5">
          <div
            onClick={() => setMenuOpen(false)}
            className={cn("transition-all duration-500", lightHeader ? "py-2.5" : "py-3 lg:py-4")}
          >
            <Logo light={!lightHeader || menuOpen} />
          </div>

          <nav
            aria-label="Primary"
            style={{ left: "calc(50% + 12px)", top: "50%", transform: "translate(-50%, -50%)" }}
            className={cn(
              "absolute hidden items-center gap-5 transition-[opacity,visibility] duration-500 lg:flex xl:gap-6 2xl:gap-4",
              showSectionLinks ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
            )}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                data-active={active === link.id}
                className={cn(
                  "link-u group relative font-mono text-[9px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300",
                  lightHeader ? "text-ink/60 hover:text-ink" : "text-[#ffe39a] hover:text-[#fff0be]",
                  active === link.id && (lightHeader ? "text-ink" : "text-[#ffe39a]"),
                )}
              >
                {link.label}
                {active === link.id && (
                  <span className="absolute -top-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 md:gap-4">
            <button
              type="button"
              onClick={onFinder}
              className={cn(
                "hidden items-center gap-2 font-mono text-[8.5px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 xl:inline-flex",
                lightHeader ? "text-ink/65 hover:text-gold" : "text-[#ffe39a] hover:text-[#fff0be]",
              )}
            >
              <Sparkles className="h-3 w-3 text-gold" strokeWidth={1.5} />
              Find your home
            </button>

            <a
              href={`tel:${project.phoneHref}`}
              className={cn(
                "hidden items-center gap-2 font-mono text-[8.5px] font-medium tracking-[0.12em] uppercase transition-colors duration-300 2xl:flex",
                lightHeader ? "text-ink/55 hover:text-ink" : "text-[#ffe39a] hover:text-[#fff0be]",
              )}
            >
              <Phone className="h-3 w-3" strokeWidth={1.5} />
              {project.phone}
            </a>

            <button
              type="button"
              onClick={onEnquire}
              data-cursor="Book"
              data-private-viewing=""
              className={cn(
                "group hidden items-center gap-2.5 border px-4 py-2.5 font-mono text-[8.5px] font-semibold tracking-[0.14em] uppercase transition-all duration-500 sm:flex",
                menuOpen
                  ? "border-ivory/35 text-ivory hover:border-gold hover:bg-gold hover:text-ink"
                  : lightHeader
                    ? "border-ink bg-ink text-ivory hover:border-gold hover:bg-gold hover:text-ink"
                    : "border-[#ffe39a]/50 text-[#ffe39a] hover:border-gold hover:bg-gold hover:text-ink",
              )}
            >
              Private viewing
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </button>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={(event) => {
                event.stopPropagation();
                setMenuOpen((prev) => !prev);
              }}
              className={cn(
                "pointer-events-auto relative z-[9999] cursor-pointer grid h-9 w-9 place-items-center border transition-colors duration-300 max-md:portrait:h-11 max-md:portrait:w-11 lg:hidden",
                menuOpen
                  ? "border-ivory/25 text-ivory hover:border-gold/60"
                  : lightHeader
                    ? "border-ink/20 text-ink hover:border-ink/50"
                    : "border-[#ffe39a]/40 text-[#ffe39a] hover:border-[#ffe39a]/70",
              )}
            >
              {menuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="pointer-events-none fixed inset-0 z-[99990] lg:hidden">
        <button
          type="button"
          aria-label="Close navigation menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
          className={cn(
            "absolute inset-0 cursor-pointer bg-[#0D1512]/75 backdrop-blur-sm transition-opacity duration-400",
            menuOpen ? "pointer-events-auto opacity-100" : "opacity-0",
          )}
        />
        <aside
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          onClick={(event) => event.stopPropagation()}
          className={cn(
            "pointer-events-auto fixed top-0 right-0 z-[99999] flex h-[100dvh] w-[82vw] max-w-[340px] flex-col overflow-y-auto border-l border-[#C1A274]/20 bg-[#0D1512] text-[#F5F1E9] shadow-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            menuOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-white/10 p-6">
            <div onClick={() => setMenuOpen(false)}>
              <Logo light />
            </div>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="grid h-11 w-11 cursor-pointer place-items-center text-[#C1A274]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-col px-6 py-4">
            {mobileNavLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/5 py-3.5 font-display text-lg tracking-wide text-[#F5F1E9] transition-colors hover:text-[#C1A274] active:text-[#C1A274]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-4 p-6 pt-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                finderTimerRef.current = window.setTimeout(onFinder, 280);
              }}
              className="flex items-center justify-between border border-[#C1A274]/40 px-4 py-3 text-left font-display text-sm text-[#F5F1E9]"
            >
              Find your residence
              <Sparkles className="h-4 w-4 text-[#C1A274]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onPrivateVisit();
              }}
              className="flex w-full items-center justify-between border border-[#C1A274] px-4 py-4 font-mono text-[9px] font-medium tracking-[0.16em] text-[#C1A274] uppercase transition-colors hover:bg-[#C1A274] hover:text-[#0D1512]"
            >
              Book Private Viewing
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <div className="space-y-2 pt-2">
              <p className="font-mono text-[7.5px] tracking-[0.22em] text-ivory/35 uppercase">Experience centre</p>
              <p className="font-display text-sm text-ivory/85">{project.address}</p>
              <a href={`tel:${project.phoneHref}`} className="inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.1em] text-gold-2">
                <Phone className="h-3 w-3" strokeWidth={1.5} /> {project.phone}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
