import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Eyebrow, Reveal, SplitLines } from "@/components/ui";
import { project } from "@/data/content";
import { EnquiryForm } from "@/components/modals";

export default function Enquiry({ id = "enquire" }: { id?: string }) {
  return (
    <section id={id} className="relative overflow-hidden bg-ink text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 12% 10%, rgba(194,165,120,0.12), transparent 65%), radial-gradient(50% 50% at 92% 90%, rgba(138,154,140,0.1), transparent 70%)",
        }}
      />
      <div className="shell relative py-20 md:py-28 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow className="text-gold-2/85">Private viewings</Eyebrow>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.02] font-light tracking-[-0.02em]">
              <SplitLines
                lines={[
                  "Come and stand",
                  <span key="2">
                    at the <em className="text-gold-2/95">top.</em>
                  </span>,
                  <span key="3" className="text-ivory/55">Stay for the view.</span>,
                ]}
              />
            </h2>
            <Reveal delay={120}>
              <p className="mt-6 max-w-sm text-[0.88rem] leading-[1.95] font-light text-ivory/55">
                Walk the show residence, see the materials in daylight, and watch the
                city turn gold from level 40. One advisor will look after you from
                first visit to handover.
              </p>
            </Reveal>

            <div className="mt-9 space-y-5">
              {[
                {
                  icon: MapPin,
                  label: "The experience centre",
                  value: project.address,
                  href: undefined,
                },
                {
                  icon: Phone,
                  label: "Speak with a residences advisor",
                  value: project.phone,
                  href: `tel:${project.phoneHref}`,
                },
                {
                  icon: Mail,
                  label: "Write to us",
                  value: project.email,
                  href: `mailto:${project.email}`,
                },
                {
                  icon: Clock,
                  label: "Viewing hours",
                  value: "Monday – Saturday, 10 am – 7 pm · Sunday by appointment",
                  href: undefined,
                },
              ].map((item, i) => (
                <Reveal
                  key={item.label}
                  delay={i * 70}
                  className="group flex items-start gap-4 border-b border-ivory/10 pb-5"
                >
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ivory/15 text-gold-2/80">
                    <item.icon className="h-3.5 w-3.5" strokeWidth={1.25} />
                  </span>
                  <div>
                    <p className="text-[7.5px] tracking-[0.22em] text-ivory/35 uppercase">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="link-u mt-1.5 inline-block text-[11.5px] tracking-wide text-ivory/85 transition-colors hover:text-gold-2"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1.5 max-w-xs text-[11.5px] leading-relaxed tracking-wide text-ivory/75">
                        {item.value}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120} className="mt-8 flex items-center gap-4">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden">
                <img decoding="async"
                  src="/images/terrace.jpg"
                  alt="Private sky terrace at Avira Heights"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-[1.15rem] leading-tight text-ivory/85">
                  Three penthouses remain.
                </p>
                <p className="mt-1 text-[8px] tracking-[0.22em] text-ivory/35 uppercase">
                  Applications of interest · Open
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal variant="scale">
              <div className="bg-ivory p-6 text-ink shadow-[0_40px_100px_-40px_rgba(0,0,0,0.6)] sm:p-8 md:p-10">
                <div className="flex items-start justify-between gap-6 border-b border-ink/10 pb-6">
                  <div>
                    <Eyebrow className="text-ink/40" line={false}>
                      Begin the conversation
                    </Eyebrow>
                    <h3 className="mt-3 font-display text-[1.9rem] leading-none font-light md:text-[2.2rem]">
                      Request a private viewing
                    </h3>
                  </div>
                  <span className="hidden font-display text-xs tracking-[0.18em] text-ink/30 sm:block">
                    01 / 01
                  </span>
                </div>
                <div className="pt-7">
                  <EnquiryForm />
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-4 text-center text-[8px] leading-relaxed tracking-[0.16em] text-ivory/25 uppercase lg:text-left">
                Marketing suite: open daily by appointment · {project.group}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
