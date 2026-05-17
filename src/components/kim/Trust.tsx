import {
  ShieldCheck,
  Award,
  Landmark,
  FlaskConical,
  Star,
  ArrowRight,
} from "lucide-react";

const credentials = [
  {
    Icon: ShieldCheck,
    title: "ISO 9001:2015",
    subtitle: "First dental chain in Vietnam",
  },
  {
    Icon: Award,
    title: "HCMC Dept. of Health",
    subtitle: "#1 ranked 2025",
  },
  {
    Icon: Landmark,
    title: "Temasek-backed",
    subtitle: "Singapore govt. investment fund",
  },
  {
    Icon: FlaskConical,
    title: "ISO 13485:2016 lab",
    subtitle: "UK-certified in-house porcelain lab",
  },
];

const whys = [
  {
    title: "Save up to 70% vs. home",
    body: "German & US ceramic materials, CAD/CAM 3D lab. Same quality as home, fraction of the price.",
  },
  {
    title: "English-speaking coordinators",
    body: "Dedicated international patient team. Free airport pickup included with every booking.",
  },
  {
    title: "X-Guide robot precision",
    body: "Implants placed with robotic guidance. 32+ Cone Beam CT machines across clinics.",
  },
  {
    title: "Ho Chi Minh City",
    body: "Direct flights from 40+ cities. World-class food, culture, and beaches nearby.",
  },
];

const reviews = [
  "Porcelain teeth at Kim Dental are really brand stuff — they raised the value of my smile. Very pleased with the quality of service. The doctor was dedicated and the clinic spacious and clean.",
  "A perfect dental experience. I am completely satisfied with my smile. Everyone, from doctors to caregivers, is very enthusiastic and friendly.",
  "Sterile and safe clinic. The consulting doctor was very detailed and professional. I am completely assured when performing services at Kim Dental.",
  "Doctors at Kim Dental are very skilled, especially understanding the needs of customers. I feel confident and proud of the bright, natural and beautiful white porcelain teeth of Kim Dental.",
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
    {children}
  </div>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight text-navy">
    {children}
  </h2>
);

export const Trust = ({ onBook }: { onBook: () => void }) => (
  <div id="trust" className="scroll-mt-20">
    {/* SECTION 1 — Why Kim Dental */}
    <section className="bg-white">
      <div className="mx-auto max-w-[1100px] px-4 py-20 md:py-28">
        <div className="max-w-2xl">
          <Eyebrow>Why Kim Dental</Eyebrow>
          <H2>Vietnam's most credentialed dental group</H2>
        </div>

        {/* Credential cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {credentials.map(({ Icon, title, subtitle }) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-white p-6 hover:border-brand-blue/40 transition-colors"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-5 text-base font-semibold text-navy">{title}</div>
              <div className="mt-1 text-sm text-muted-foreground">{subtitle}</div>
            </div>
          ))}
        </div>

        {/* Why grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {whys.map((w) => (
            <div
              key={w.title}
              className="rounded-xl border border-brand-ice/60 bg-brand-ice-light/30 border-l-4 border-l-brand-blue p-6"
            >
              <div className="text-base md:text-lg font-semibold text-navy">{w.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* SECTION 2 — Patient reviews */}
    <section className="bg-background">
      <div className="mx-auto max-w-[1100px] px-4 py-20 md:py-28">
        <div className="max-w-2xl">
          <Eyebrow>Patient stories</Eyebrow>
          <H2>What our patients say</H2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((quote, i) => (
            <article
              key={i}
              className="rounded-xl border border-border bg-white p-7 shadow-sm"
            >
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 italic text-[15px] leading-relaxed text-foreground/85">
                "{quote}"
              </p>
              <div className="mt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {i === 3 ? "Minh Tu - Miss Superanational Asia 2018" : "Kim Dental patient · verified review"}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CTA strip */}
      <div style={{ backgroundColor: "#1a3a6b" }} className="w-full">
        <div className="mx-auto max-w-[1100px] px-4 py-10 md:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="font-serif text-2xl md:text-3xl font-semibold text-white">
              Ready to see pricing?
            </div>
            <div className="mt-2 text-sm md:text-base text-white/70">
              Browse procedures with transparent costs — no hidden fees.
            </div>
          </div>
          <button
            onClick={onBook}
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-md bg-brand-blue px-6 py-3 text-sm md:text-base font-semibold text-white hover:bg-brand-blue-dark transition-colors shadow-lg shadow-brand-blue/20"
          >
            See procedures <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  </div>
);