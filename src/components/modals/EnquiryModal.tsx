import { useEffect, useRef } from "react";
import { Phone, X } from "lucide-react";
import { useLockBody } from "@/lib/hooks";
import { project } from "@/data/content";
import EnquiryForm from "./EnquiryForm";

export default function EnquiryModal({
  open,
  context,
  onClose,
}: {
  open: boolean;
  context?: string;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useLockBody(open);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (open) closeButtonRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-end justify-center md:items-center md:p-6">
      <button
        type="button"
        aria-label="Close enquiry"
        onClick={onClose}
        className="fade-in-soft absolute inset-0 bg-ink/85 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        className="zoom-in-soft relative z-10 grid max-h-[94dvh] w-full max-w-4xl overflow-y-auto bg-ivory text-ink md:max-h-[94svh] md:grid-cols-5"
      >
        <div className="relative hidden md:col-span-2 md:block">
          <img decoding="async"
            src="/images/clubhouse.jpg"
            alt="The Avira Club lounge"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/20" />
          <div className="relative flex h-full flex-col justify-between p-7 text-ivory">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
                <path d="M16 4.5 27.5 27.5h-5.1L16 13.2l-6.4 14.3H4.5L16 4.5Z" fill="#D9C09A" />
              </svg>
              <span className="text-[8px] tracking-[0.3em] text-ivory/70 uppercase">
                Avira Heights
              </span>
            </div>
            <div>
              <p className="font-display text-[1.8rem] leading-[1.15] font-light">
                &ldquo;The quietest luxury is a home that already knows what you
                need.&rdquo;
              </p>
              <p className="mt-4 text-[8px] tracking-[0.22em] text-gold-2/80 uppercase">
                A higher way of living
              </p>
              <div className="mt-7 space-y-2 border-t border-ivory/20 pt-5">
                <p className="text-[9px] tracking-[0.16em] text-ivory/50 uppercase">
                  Already considering?
                </p>
                <a
                  href={`tel:${project.phoneHref}`}
                  className="flex items-center gap-2 text-[11px] tracking-[0.1em] text-ivory/85 hover:text-gold-2"
                >
                  <Phone className="h-3 w-3" strokeWidth={1.25} /> {project.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative p-6 sm:p-8 md:col-span-3 md:p-9">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close enquiry"
            className="absolute top-5 right-5 z-10 grid h-11 w-11 place-items-center border border-ink/15 text-ink/55 transition-colors hover:border-ink hover:text-ink md:h-9 md:w-9"
          >
            <X className="h-4 w-4" strokeWidth={1.25} />
          </button>
          <p className="text-[8px] tracking-[0.3em] text-gold uppercase">
            {context ? `Enquiry · ${context}` : "Private residences"}
          </p>
          <h2
            id="enquiry-title"
            className="mt-3 max-w-xs font-display text-[2rem] leading-[1.08] font-light md:text-[2.35rem]"
          >
            Let&rsquo;s arrange your <em className="text-ink/70">visit.</em>
          </h2>
          <p className="mt-3 mb-6 max-w-sm text-[10.5px] leading-[1.8] font-light text-ink/50">
            Share a few details and a residences advisor will call you to plan a
            private viewing at the Avira experience centre.
          </p>
          <EnquiryForm compact context={context} />
        </div>
      </div>
    </div>
  );
}
