import { MessageCircle, ArrowRight } from "lucide-react";

type Props = {
  onExplore: () => void;
  onBook: () => void;
};

const stats = [
  { value: "300+", label: "Dental chairs, HCMC" },
  { value: "#1", label: "HCMC Dept. of Health 2025" },
  { value: "ISO 9001", label: "Quality certified" },
  { value: "5-star", label: "Rated by US & AU patients" },
];

export const Hero = ({ onExplore, onBook }: Props) => (
  <section
    className="relative text-white overflow-hidden"
    style={{
      background:
        "linear-gradient(rgba(8,21,46,0.35), rgba(8,21,46,0.55)), url('/images/hero-bg.png') center center / cover no-repeat",
    }}
  >
    {/* soft glow */}
    <div className="pointer-events-none absolute inset-0 opacity-60">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[480px] w-[900px] rounded-full bg-brand-blue/20 blur-3xl" />
    </div>

    <div className="relative container mx-auto px-4 pt-20 pb-16 md:pt-28 md:pb-24">
      {/* Badge */}
      <div className="flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs md:text-sm text-brand-ice">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-ice" />
          ISO 9001 certified · #1 rated dental chain in Ho Chi Minh City
        </span>
      </div>

      {/* H1 */}
      <h1
        className="mt-8 mx-auto text-center font-serif font-semibold tracking-tight leading-[1.2] text-white whitespace-nowrap"
        style={{ maxWidth: 780, fontSize: 42 }}
      >
        World-class dental care in Vietnam.
        <br />
        <span className="font-semibold" style={{ color: "#a8cfe0" }}>
          Save up to 70% vs. at home.
        </span>
      </h1>

      {/* Subtext */}
      <p
        className="mt-6 mx-auto text-center font-sans"
        style={{ maxWidth: 480, fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.6)" }}
      >
        Vietnam's most trusted dental group — ISO certified, government-ranked #1,
        backed by Temasek. Thousands of international patients treated every year.
      </p>

      {/* CTAs */}
      <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={onExplore}
          className="inline-flex items-center justify-center rounded-md border border-white/40 px-6 py-3 text-sm md:text-base font-semibold text-white hover:bg-white/10 transition-colors"
        >
          Tell me more
        </button>
        <button
          onClick={onBook}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-blue px-6 py-3 text-sm md:text-base font-semibold text-white hover:bg-brand-blue-dark transition-colors shadow-lg shadow-brand-blue/30"
        >
          I'm ready to book <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Stats bar */}
      <div
        className="mt-16 grid grid-cols-2 md:grid-cols-4 mx-auto max-w-3xl rounded-md"
        style={{ backgroundColor: "rgba(8,21,46,0.3)" }}
      >
        {stats.map((s, i) => (
          <div
            key={s.value}
            className={`px-6 py-4 text-center ${i !== 0 ? "md:border-l border-white/10" : ""} ${i % 2 === 1 ? "border-l border-white/10" : ""} ${i >= 2 ? "border-t md:border-t-0 border-white/10" : ""}`}
          >
            <div className="font-sans font-medium text-white" style={{ fontSize: 20 }}>
              {s.value}
            </div>
            <div
              className="mt-1 font-sans"
              style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Chat nudge */}
      <div className="mt-6 flex justify-center">
        <button className="inline-flex items-center gap-2 text-sm text-brand-ice/90 hover:text-white transition-colors">
          <MessageCircle className="h-4 w-4" />
          Chat with a patient coordinator
        </button>
      </div>
    </div>
  </section>
);