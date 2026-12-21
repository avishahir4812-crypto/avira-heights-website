import { memo, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Logo, Reveal } from "@/components/ui";
import { navLinks, project } from "@/data/content";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7.5 10.5V17M7.5 7.4v.1M11.5 17v-3.6a2.1 2.1 0 0 1 4.2 0V17" strokeLinecap="round" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} className={className} aria-hidden="true">
      <rect x="2.5" y="6" width="19" height="12" rx="3.5" />
      <path d="m10.4 9.4 5 2.6-5 2.6V9.4Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const projectLinks = [
  { label: "The philosophy", href: "#philosophy" },
  { label: "Residences", href: "#residences" },
  { label: "The Avira Club", href: "#amenities" },
  { label: "Neighbourhood", href: "#location" },
  { label: "Gallery", href: "#gallery" },
  { label: "Private viewing", href: "#enquire" },
];

export default memo(function Footer({
  onEnquire,
  footerRef,
}: {
  onEnquire: (context?: string) => void;
  footerRef?: React.RefObject<HTMLElement | null>;
}) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-ivory/10 bg-ink pb-20 text-ivory lg:pb-0"
    >
      <div className="shell relative pt-16 md:pt-20">
        <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-[17rem] text-[11px] leading-[1.9] font-light text-ivory/45">
              A singular tower of 118 residences in Banjara Hills — built slowly, by
              people who believe a home should feel inevitable.
            </p>
            <div className="mt-7 flex items-center gap-2">
              {[
                { Icon: InstagramIcon, label: "Instagram", href: "https://instagram.com" },
                { Icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com" },
                { Icon: YoutubeIcon, label: "YouTube", href: "https://youtube.com" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${project.name} on ${label}`}
                  className="grid h-11 w-11 place-items-center border border-ivory/15 text-ivory/50 transition-all duration-500 hover:border-gold hover:text-gold sm:h-9 sm:w-9"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
            <div className="mt-7 inline-flex items-center gap-2.5 border border-ivory/12 px-3 py-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              <span className="text-[7.5px] tracking-[0.22em] text-ivory/50 uppercase">
                Now previewing · Possession {project.possession}
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <Reveal delay={60}>
              <p className="text-[7.5px] font-medium tracking-[0.26em] text-ivory/30 uppercase">
                Explore
              </p>
              <ul className="mt-5 space-y-3">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="link-u text-[10.5px] tracking-[0.08em] text-ivory/65 transition-colors hover:text-gold-2"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => onEnquire("Private viewing")}
                    className="link-u text-[10.5px] tracking-[0.08em] text-ivory/65 transition-colors hover:text-gold-2"
                  >
                    Book a viewing
                  </button>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <p className="text-[7.5px] font-medium tracking-[0.26em] text-ivory/30 uppercase">
                The project
              </p>
              <ul className="mt-5 space-y-3">
                {projectLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="link-u text-[10.5px] tracking-[0.08em] text-ivory/65 transition-colors hover:text-gold-2"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={180} className="col-span-2 sm:col-span-1">
              <p className="text-[7.5px] font-medium tracking-[0.26em] text-ivory/30 uppercase">
                Experience centre
              </p>
              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-gold/70" strokeWidth={1.25} />
                  <span className="text-[10.5px] leading-relaxed text-ivory/60">
                    {project.address}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-3 w-3 shrink-0 text-gold/70" strokeWidth={1.25} />
                  <a
                    href={`tel:${project.phoneHref}`}
                    className="link-u text-[10.5px] text-ivory/60 hover:text-gold-2"
                  >
                    {project.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-3 w-3 shrink-0 text-gold/70" strokeWidth={1.25} />
                  <a
                    href={`mailto:${project.email}`}
                    className="link-u text-[10px] whitespace-nowrap text-ivory/60 hover:text-gold-2"
                  >
                    {project.email}
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={220} className="lg:col-span-3">
            <p className="text-[7.5px] font-medium tracking-[0.26em] text-ivory/30 uppercase">
              The Avira journal
            </p>
            <p className="mt-5 max-w-[16rem] font-display text-[1.35rem] leading-snug font-light text-ivory/80">
              Notes on design, place and quiet living.
            </p>
            {subscribed ? (
              <div className="mt-5 border-b border-gold/40 pb-3">
                <p className="text-[10.5px] text-gold-2">You&rsquo;re on the list.</p>
                <p className="mt-1 text-[8px] tracking-[0.16em] text-ivory/35 uppercase">
                  The next edition, seasonally
                </p>
              </div>
            ) : (
              <form onSubmit={subscribe} className="mt-5">
                <div className="flex items-center border-b border-ivory/20 focus-within:border-gold">
                <label htmlFor="journal-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="journal-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError("");
                  }}
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? "journal-email-error" : undefined}
                  placeholder="Your email address"
                  className="w-full bg-transparent py-2.5 text-[11px] font-light tracking-wide text-ivory outline-none placeholder:text-ivory/30"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to the Avira Journal"
                  className="grid h-11 w-11 shrink-0 place-items-center text-ivory/50 transition-colors hover:text-gold sm:h-8 sm:w-8"
                >
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
                </div>
                {emailError && (
                  <p
                    id="journal-email-error"
                    role="alert"
                    className="mt-2 text-[9.5px] leading-snug text-[#b4684f]"
                  >
                    {emailError}
                  </p>
                )}
              </form>
            )}
            <p className="mt-3 text-[7.5px] leading-relaxed tracking-[0.14em] text-ivory/25 uppercase">
              No noise. Unsubscribe anytime.
            </p>
            <p className="mt-8 text-[8px] tracking-[0.18em] text-ivory/30 uppercase">
              RERA · {project.rera}
            </p>
          </Reveal>
        </div>

        <div className="relative border-t border-ivory/10 pt-6 pb-8 md:pt-8">
          <div className="flex flex-col leading-[0.82] md:flex-row md:items-baseline md:justify-between md:gap-8">
            <span className="bg-gradient-to-b from-ivory via-ivory/85 to-ivory/25 bg-clip-text font-display text-[clamp(3.1rem,10.5vw,9rem)] font-light tracking-[-0.02em] text-transparent">
              AVIRA
            </span>
            <span className="bg-gradient-to-b from-gold-2/90 to-gold/25 bg-clip-text font-display text-[clamp(3.1rem,10.5vw,9rem)] font-light tracking-[-0.02em] text-transparent italic">
              HEIGHTS
            </span>
          </div>
          <div className="mt-5 flex items-center justify-between text-[7.5px] tracking-[0.24em] text-ivory/30 uppercase">
            <span>Banjara Hills · Hyderabad</span>
            <span className="hidden sm:block">A higher way of living</span>
            <span>Est. 2008</span>
          </div>
        </div>

        <div className="border-t border-ivory/10 py-6">
          <p className="max-w-4xl text-[8px] leading-[1.9] tracking-[0.06em] text-ivory/25 md:text-[7.5px]">
            {project.name} is a proposed residential development by {project.group}. All
            images, renders, dimensions and representations are artistic impressions,
            indicative only, and do not constitute a legal offer or contract. Saleable
            and carpet areas are as per sanctioned plans. Prices are exclusive of GST,
            registration and statutory charges and are subject to change without notice.
            RERA registration no. {project.rera}, available at rera.telangana.gov.in.
          </p>
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[7.5px] tracking-[0.18em] text-ivory/40 uppercase">
              <span>© 2026 {project.group}</span>
              <a href="#enquire" className="transition-colors hover:text-ivory">
                Privacy
              </a>
              <a href="#enquire" className="transition-colors hover:text-ivory">
                Terms
              </a>
              <a href="#enquire" className="transition-colors hover:text-ivory">
                Disclaimer
              </a>
            </div>
            <a
              href="#top"
              className="group inline-flex items-center gap-2.5 self-start text-[7.5px] tracking-[0.22em] text-ivory/45 uppercase transition-colors hover:text-gold-2 sm:self-auto"
            >
              Back to top
              <span className="grid h-7 w-7 place-items-center rounded-full border border-ivory/20 transition-colors group-hover:border-gold">
                <ArrowUp className="h-3 w-3" strokeWidth={1.25} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
});
