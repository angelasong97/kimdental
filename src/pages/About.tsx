import { Award, Landmark, FlaskConical, ShieldCheck, Bot, ScanLine, Activity } from "lucide-react";
import { Nav } from "@/components/kim/Nav";
import { ChatButton } from "@/components/kim/ChatButton";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
    {children}
  </div>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "#08152e" }}>
    {children}
  </h2>
);

const stats = [
  { num: "300+", label: "Dental chairs" },
  { num: "200+", label: "Specialist doctors" },
  { num: "#1", label: "HCMC Dept. of Health 2025" },
  { num: "ISO 9001", label: "Certified since 2015" },
];

const credentials = [
  { Icon: ShieldCheck, title: "ISO 9001:2015", body: "First dental chain in Vietnam to achieve this standard" },
  { Icon: Award, title: "HCMC Dept. of Health", body: "Ranked #1 across quality evaluations in 2025" },
  { Icon: Landmark, title: "Temasek-backed", body: "Investment by Singapore's government fund" },
  { Icon: FlaskConical, title: "ISO 13485:2016", body: "UK-certified in-house porcelain lab" },
];

const tech = [
  { Icon: Bot, title: "X-Guide robotic implants", body: "Precision robot-assisted implant placement for every case." },
  { Icon: ScanLine, title: "100+ 3D intraoral scanners", body: "Digital impressions across every clinic — no messy moulds." },
  { Icon: Activity, title: "32+ Cone Beam CT machines", body: "Full 3D imaging on-site for accurate diagnosis and planning." },
];

const cities = ["Ho Chi Minh City", "Hanoi", "Bien Hoa", "Binh Duong", "Vung Tau"];

const About = () => (
  <div className="min-h-screen bg-background font-sans text-foreground">
    <Nav />
    <main>
      {/* Hero band */}
      <section style={{ backgroundColor: "#08152e" }}>
        <div className="mx-auto max-w-[1100px] px-4 py-20 md:py-28">
          <h1 className="font-serif text-4xl md:text-5xl font-semibold tracking-tight text-white max-w-3xl">
            Vietnam's most trusted dental group
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/60 max-w-2xl">
            Founded in Ho Chi Minh City. Built on quality, transparency, and long-term patient care.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <div>
            <Eyebrow>Our story</Eyebrow>
            <H2>20+ years of dental excellence</H2>
            <div className="mt-6 space-y-4 text-[15px]" style={{ color: "#3d5a73", lineHeight: 1.8 }}>
              <p>
                Kim Dental was founded in Ho Chi Minh City with a single mission: make world-class dental care accessible,
                safe, and affordable. Today we operate across major cities in Vietnam — Ho Chi Minh City, Hanoi, Bien Hoa,
                Binh Duong, and Vung Tau — with 300+ dental chairs and a team of 200+ specialist doctors.
              </p>
              <p>
                We were among the first dental chains in Vietnam to achieve ISO 9001:2015 certification, and our in-house
                porcelain laboratory holds ISO 13485:2016 UK certification — the international standard for medical device
                quality. Every crown and veneer is fabricated on-site using CAD/CAM 3D technology with raw ceramic materials
                sourced from Germany and the United States.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 self-start">
            {stats.map((s) => (
              <div key={s.label} className="rounded-lg p-6" style={{ backgroundColor: "#f4f7fb" }}>
                <div className="font-serif text-3xl font-semibold" style={{ color: "#08152e" }}>{s.num}</div>
                <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section style={{ backgroundColor: "#f4f7fb" }}>
        <div className="mx-auto max-w-[1100px] px-4 py-20 md:py-28">
          <div className="max-w-2xl">
            <Eyebrow>Accreditations & recognition</Eyebrow>
            <H2>Credentials that speak for themselves</H2>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {credentials.map(({ Icon, title, body }) => (
              <div key={title} className="rounded-lg bg-white p-6 text-center" style={{ border: "1px solid #e2e8f0" }}>
                <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-lg" style={{ backgroundColor: "#eef5ff", color: "#2e7cc4" }}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-4 font-semibold" style={{ color: "#08152e" }}>{title}</div>
                <p className="mt-1.5 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-20 md:py-28">
          <div className="max-w-2xl">
            <Eyebrow>Our technology</Eyebrow>
            <H2>International-standard equipment</H2>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {tech.map(({ Icon, title, body }) => (
              <div key={title} className="rounded-lg p-6" style={{ border: "1px solid #e2e8f0" }}>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg" style={{ backgroundColor: "#eef5ff", color: "#2e7cc4" }}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-4 font-semibold" style={{ color: "#08152e" }}>{title}</div>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section style={{ backgroundColor: "#f4f7fb" }}>
        <div className="mx-auto max-w-[1100px] px-4 py-20 md:py-28">
          <div className="max-w-2xl">
            <Eyebrow>Find us</Eyebrow>
            <H2>Clinics across Vietnam</H2>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {cities.map((c) => (
              <span key={c} className="rounded-full bg-white px-5 py-2.5 text-sm font-medium" style={{ color: "#08152e", border: "1px solid #e2e8f0" }}>
                {c}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Open Monday–Saturday 8:00am–8:00pm
          </p>
        </div>
      </section>
    </main>
    <ChatButton />
  </div>
);

export default About;
