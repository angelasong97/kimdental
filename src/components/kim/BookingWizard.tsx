import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import tourDaNang from "@/assets/tours/da-nang.jpeg";
import tourHoiAn from "@/assets/tours/hoi-an.jpg";
import tourHaLongBay from "@/assets/tours/ha-long-bay.jpg";
import tourStreetFood from "@/assets/tours/street-food.jpeg";
import hotelCaravelle from "@/assets/hotels/caravelle.jpg";
import hotelLiberty from "@/assets/hotels/liberty.jpg";
import hotelBuiVien from "@/assets/hotels/bui-vien.jpg";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Building2,
  Clock,
  Pencil,
  Star,
  CheckCircle2,
  CalendarDays,
  MessageCircle,
  MailCheck,
  Gift,
  Users,
} from "lucide-react";

type Category = "All" | "Implants" | "Veneers" | "Orthodontics" | "Whitening" | "General";
const filters: Category[] = ["All", "Implants", "Veneers", "Orthodontics", "Whitening", "General"];

type Procedure = {
  id: string;
  category: Exclude<Category, "All">;
  title: string;
  badge?: string;
  price: string;
  priceNum: number;
  homePrice: string;
  save: string;
  description: string;
};

const procedures: Procedure[] = [
  { id: "implant", category: "Implants", title: "Dental implant (Safest technology)", badge: "Most popular", price: "from $680", priceNum: 680, homePrice: "~$3,500 at home", save: "Save 80%", description: "X-Guide robot-assisted. Titanium implant + crown. 2–3 visits over 5–7 days." },
  { id: "veneers", category: "Veneers", title: "Porcelain veneers (SwiftPerfect)", price: "from $200/tooth", priceNum: 200, homePrice: "~$1,200 at home", save: "Save 83%", description: "E-max or zirconia. CAD/CAM 3D design. 6–10 teeth common. 3–5 day process." },
  { id: "invisalign", category: "Orthodontics", title: "Invisalign (Optimal Align)", price: "from $1,600", priceNum: 1600, homePrice: "~$6,500 at home", save: "Save 75%", description: "3D intraoral scanning. Remote check-ins post-visit available." },
  { id: "whitening", category: "Whitening", title: "Teeth whitening (Beyond)", price: "from $80", priceNum: 80, homePrice: "~$600 at home", save: "Save 87%", description: "Beyond Whitening Accelerator. 1 session. Often combined with other treatments." },
];

const doctors = [
  { value: "No preference", label: "No preference", specialty: "(recommended)" },
  { value: "Dr. Lam Vinh Phuc", label: "Dr. Lam Vinh Phuc", specialty: "Implants, trained Munster University Germany" },
  { value: "Dr. Nguyen Huu Nam", label: "Dr. Nguyen Huu Nam", specialty: "Implants, MSc. trained in Australia" },
  { value: "Dr. Pham Xuan Giang Viet", label: "Dr. Pham Xuan Giang Viet", specialty: "Implants & Oral Surgery" },
];

const branches = [
  { value: "no-preference", label: "No preference (nearest to hotel)" },
  { value: "d1-hbt", label: "District 1 — 150-152 Hai Ba Trung, Da Kao Ward (most central, recommended for international patients)" },
  { value: "d1-ndc", label: "District 1 — 31 Nguyen Dinh Chieu St" },
  { value: "d3", label: "District 3 — 396-398 3 Thang 2 St, Ward 12" },
  { value: "d10", label: "District 10 — 3 Thang 2 St, Ward 12" },
  { value: "tanbinh", label: "Tan Binh — 304 Cong Hoa, Ward 13" },
  { value: "thuduc", label: "Thu Duc — 46A Vo Van Ngan, Truong Tho Ward" },
];

type Hotel = { id: string; name: string; stars: number; distance: string; price: number; was: number };
const hotels: Hotel[] = [
  { id: "caravelle", name: "Caravelle Saigon", stars: 5, distance: "0.4km from clinic", price: 89, was: 101 },
  { id: "liberty", name: "Liberty Central Saigon", stars: 4, distance: "0.8km from clinic", price: 52, was: 59 },
  { id: "buiVien", name: "Bui Vien Boutique Hotel", stars: 3, distance: "1.2km from clinic", price: 28, was: 32 },
];

const hotelImages: Record<string, string> = {
  caravelle: hotelCaravelle,
  liberty: hotelLiberty,
  buiVien: hotelBuiVien,
};

const tourImages: Record<string, { src: string; alt: string }> = {
  danang: {
    src: tourDaNang,
    alt: "My Khe Beach, Da Nang, Vietnam — white sand and clear blue water",
  },
  hoian: {
    src: tourHoiAn,
    alt: "Colourful lantern-lined street in Hoi An ancient town, Vietnam",
  },
  halong: {
    src: tourHaLongBay,
    alt: "Limestone karsts rising from Ha Long Bay at sunset",
  },
  streetfood: {
    src: tourStreetFood,
    alt: "Street food scene in Ho Chi Minh City at night",
  },
};

type Tour = {
  id: string;
  title: string;
  tag: string;
  hook: string;
  blurb: string;
  price: number;
};

const tours: Tour[] = [
  {
    id: "danang",
    title: "Da Nang & My Khe Beach",
    tag: "1hr flight from HCMC",
    hook: "The perfect recovery destination — pristine beach, no crowds, world-class seafood.",
    blurb:
      "Da Nang is Vietnam's most liveable city for good reason. Spend your post-treatment days at My Khe beach — one of the cleanest in Southeast Asia — or take a short drive to the Marble Mountains. The seafood here is legendary. Package includes return flights and 2 nights in a beachfront hotel.",
    price: 180,
  },
  {
    id: "hoian",
    title: "Hoi An Ancient Town",
    tag: "30 min from Da Nang",
    hook: "Lantern-lit streets, bespoke tailors, and the best Cao Lau you'll ever eat.",
    blurb:
      "UNESCO-listed Hoi An is a short drive from Da Nang — easily combined as a day trip or overnight. Walk the old town at golden hour, get a suit made overnight, take a cooking class, or just sit by the river with a bowl of White Rose dumplings. One of Vietnam's most beloved destinations for good reason.",
    price: 45,
  },
  {
    id: "halong",
    title: "Ha Long Bay",
    tag: "2hr flight + 2hr drive from HCMC",
    hook: "2,000 limestone islands rising from emerald water. Vietnam's most iconic landscape.",
    blurb:
      "A UNESCO World Heritage site and one of the natural wonders of the world. Spend 2 days on a traditional junk boat, kayaking through hidden lagoons and watching the sun set over the karst formations. Package includes return flights from HCMC, 2-night cruise, and all meals.",
    price: 220,
  },
  {
    id: "streetfood",
    title: "HCMC Street Food & Culture",
    tag: "Right here in Ho Chi Minh City",
    hook: "The city that never sleeps — explore it the right way, on the back of a motorbike.",
    blurb:
      "Ho Chi Minh City is one of Asia's great food cities. Our evening motorbike tour hits 8 stops across the city — from steaming bowls of pho in District 4 to bánh mì at a 50-year-old street stall. Finish at a rooftop bar overlooking the skyline. No dental treatment required to enjoy this one.",
    price: 35,
  },
];

const todayPlus = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

const fmtDate = (iso: string) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const fmtDateLong = (iso: string) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

const Stars = ({ n }: { n: number }) => (
  <div className="flex gap-0.5 text-amber-400">
    {Array.from({ length: n }).map((_, i) => (
      <Star key={i} className="h-3.5 w-3.5 fill-current" />
    ))}
  </div>
);

const STEP_NAMES: Record<number, string> = {
  1: "Procedure",
  2: "Date & doctor",
  3: "Accommodation",
  4: "Day tours",
  5: "Pre-trip prep",
};

const ProgressBar = ({ step, onBack }: { step: 1 | 2 | 3 | 4 | 5; onBack: () => void }) => {
  return (
    <div className="bg-white" style={{ borderBottom: "0.5px solid #e0e8f0" }}>
      <div className="mx-auto max-w-[1100px] px-4 py-3 flex items-center justify-between gap-3">
        <div className="w-[72px] flex justify-start">
          {step > 1 ? (
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1 text-sm font-medium hover:opacity-80"
              style={{ color: "#2e7cc4" }}
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
          ) : null}
        </div>
        <div
          className="inline-flex items-center rounded-full px-4 py-1.5 text-xs"
          style={{ backgroundColor: "#fff", border: "0.5px solid #ccd9ea", borderRadius: 20 }}
        >
          <span style={{ color: "#08152e", fontWeight: 500 }}>Step {step}</span>
          <span style={{ color: "#6b8099" }}>&nbsp;of 5 — {STEP_NAMES[step]}</span>
        </div>
        <div className="w-[72px]" aria-hidden="true" />
      </div>
    </div>
  );
};

export const BookingWizard = ({ onExitToHome }: { onExitToHome?: () => void }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [procedureId, setProcedureId] = useState<string>("");
  const [filter, setFilter] = useState<Category>("All");
  const [arrival, setArrival] = useState<string>(todayPlus(14));
  const [departure, setDeparture] = useState<string>(todayPlus(21));
  const [doctor, setDoctor] = useState<string>("No preference");
  const [branch, setBranch] = useState<string>("no-preference");
  const [hotelId, setHotelId] = useState<string>("");
  const [selectedTours, setSelectedTours] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const procedure = procedures.find((p) => p.id === procedureId);
  const hotel = hotels.find((h) => h.id === hotelId);

  const visibleProcs = procedures.filter((p) => filter === "All" || p.category === filter);

  const toggleTour = (id: string) => {
    setSelectedTours((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };
  const toggleExpand = (id: string) => {
    setExpanded((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const nights = useMemo(() => {
    if (!arrival || !departure) return 1;
    const a = new Date(arrival).getTime();
    const d = new Date(departure).getTime();
    const diff = Math.round((d - a) / (1000 * 60 * 60 * 24));
    return Math.max(1, diff);
  }, [arrival, departure]);

  const { hotelTotal, toursTotal, subtotal, discount, total } = useMemo(() => {
    const procPrice = procedure?.priceNum ?? 0;
    const hotelTotal = (hotel?.price ?? 0) * nights;
    const toursTotal = tours.filter((t) => selectedTours.has(t.id)).reduce((s, t) => s + t.price, 0);
    const subtotal = procPrice + hotelTotal + toursTotal;
    const discount = Math.round((hotelTotal + toursTotal) * 0.12);
    return { hotelTotal, toursTotal, subtotal, discount, total: subtotal - discount };
  }, [procedure, hotel, nights, selectedTours]);

  const goBack = () => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : s));

  // Completion view
  if (completed) {
    return (
      <ConfirmationScreen
        procedure={procedure}
        branchLabel={branches.find((b) => b.value === branch)?.label ?? "No preference"}
        doctor={doctor}
        arrival={arrival}
        departure={departure}
        hotel={hotel}
        nights={nights}
        selectedTourTitles={tours.filter((t) => selectedTours.has(t.id)).map((t) => t.title)}
        hotelTotal={hotelTotal}
        toursTotal={toursTotal}
        discount={discount}
        total={total}
        onStartOver={onExitToHome}
      />
    );
  }

  return (
    <div>
      <ProgressBar step={step} onBack={goBack} />

      {step === 1 && (
        <section style={{ backgroundColor: "#f4f7fb" }}>
          <div className="mx-auto max-w-[900px] px-4 py-16 md:py-20">
            <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
              Step 1 of 5
            </div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "#08152e" }}>
              What would you like done?
            </h2>

            <div className="mt-8 flex flex-wrap gap-2">
              {filters.map((f) => {
                const active = f === filter;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className="rounded-full px-4 py-2 text-sm font-medium transition-colors border"
                    style={
                      active
                        ? { backgroundColor: "#1a3a6b", color: "#fff", borderColor: "#1a3a6b" }
                        : { backgroundColor: "#fff", color: "#3d5a73", borderColor: "#e2e8f0" }
                    }
                  >
                    {f}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {visibleProcs.map((p) => {
                const sel = procedureId === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setProcedureId(p.id)}
                    className="text-left rounded-lg bg-white transition-all"
                    style={{
                      border: sel ? "2px solid #2e7cc4" : "1px solid #e2e8f0",
                      padding: sel ? "23px" : "24px",
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-xl font-semibold" style={{ color: "#08152e" }}>
                        {p.title}
                      </h3>
                      {p.badge && (
                        <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          {p.badge}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-lg font-semibold" style={{ color: "#08152e" }}>{p.price}</span>
                      <span className="text-sm line-through text-muted-foreground">{p.homePrice}</span>
                      <span className="text-sm font-semibold text-emerald-600">{p.save}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  </button>
                );
              })}
            </div>

            <div
              className="mt-8 flex items-start gap-4 rounded-lg p-5"
              style={{ backgroundColor: "#eef5ff", border: "1px solid #b5d4f4" }}
            >
              <ShieldCheck className="h-6 w-6 shrink-0 mt-0.5" style={{ color: "#2e7cc4" }} />
              <div>
                <div className="font-semibold" style={{ color: "#08152e" }}>Insurance & reimbursement</div>
                <p className="mt-1 text-sm text-muted-foreground">
                  We provide full itemized receipts, X-rays, and treatment documentation to support your insurance claim at home.
                </p>
              </div>
            </div>

            <button
              disabled={!procedureId}
              onClick={() => setStep(2)}
              className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-md px-6 py-4 text-base font-semibold transition-colors"
              style={
                procedureId
                  ? { backgroundColor: "#1a3a6b", color: "#fff" }
                  : { backgroundColor: "#cbd5e1", color: "#fff", cursor: "not-allowed" }
              }
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="bg-white">
          <div className="mx-auto max-w-[700px] px-4 py-16 md:py-20">
            <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
              Step 2 of 5
            </div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "#08152e" }}>
              Choose your date and doctor
            </h2>

            {procedure && (
              <div
                className="mt-6 flex items-center justify-between rounded-md px-4 py-3"
                style={{ backgroundColor: "#f4f7fb", border: "1px solid #e2e8f0" }}
              >
                <div className="text-sm" style={{ color: "#08152e" }}>
                  <span className="font-semibold">{procedure.title}</span>
                  <span className="text-muted-foreground"> · {procedure.price}</span>
                </div>
                <button onClick={() => setStep(1)} className="text-sm font-semibold" style={{ color: "#2e7cc4" }}>
                  Edit
                </button>
              </div>
            )}

            <div className="mt-8 space-y-6">
              <label className="block">
                <span className="text-sm font-medium" style={{ color: "#08152e" }}>Preferred arrival date</span>
                <input
                  type="date"
                  value={arrival}
                  onChange={(e) => setArrival(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
                <span className="mt-1.5 block text-xs text-muted-foreground">
                  We'll confirm exact appointment times by email within 24 hours.
                </span>
              </label>
              <label className="block">
                <span className="text-sm font-medium" style={{ color: "#08152e" }}>Doctor preference</span>
                <select
                  value={doctor}
                  onChange={(e) => setDoctor(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                >
                  {doctors.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label} — {d.specialty}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium" style={{ color: "#08152e" }}>Preferred clinic location</span>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                >
                  {branches.map((b) => (
                    <option key={b.value} value={b.value}>{b.label}</option>
                  ))}
                </select>
                <span className="mt-1.5 block text-xs text-muted-foreground">
                  All branches maintain the same ISO 9001 standards and equipment. District 1 is closest to most tourist hotels.
                </span>
              </label>
            </div>

            <div
              className="mt-6 flex items-start gap-3 rounded-md px-4 py-3"
              style={{ backgroundColor: "#eef5ff", border: "1px solid #b5d4f4" }}
            >
              <Clock className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#2e7cc4" }} />
              <p className="text-sm" style={{ color: "#08152e" }}>
                Open Monday–Saturday 8:00am–8:00pm · Sunday 8:00am–4:00pm · Vietnam time (ICT, UTC+7)
              </p>
            </div>

            <button
              onClick={() => {
                if (arrival) {
                  const d = new Date(arrival);
                  d.setDate(d.getDate() + 7);
                  setDeparture(d.toISOString().slice(0, 10));
                }
                setStep(3);
              }}
              className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-md px-6 py-4 text-base font-semibold text-white"
              style={{ backgroundColor: "#1a3a6b" }}
            >
              Confirm & continue <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section style={{ backgroundColor: "#f4f7fb" }} className="pb-32">
          <div className="mx-auto max-w-[1000px] px-4 py-16 md:py-20">
            <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
              Step 3 of 5
            </div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "#08152e" }}>
              Where would you like to stay?
            </h2>

            <div className="mt-6 rounded-lg bg-white p-4 flex flex-col sm:flex-row sm:items-center gap-4" style={{ border: "1px solid #e2e8f0" }}>
              <DateField label="Arrival" value={arrival} onChange={setArrival} />
              <span className="text-muted-foreground hidden sm:inline">·</span>
              <DateField label="Departure" value={departure} onChange={setDeparture} />
            </div>

            <div
              className="mt-4 flex items-center gap-3 rounded-md px-4 py-3"
              style={{ backgroundColor: "#e6f7ef", border: "1px solid #1a7a4a" }}
            >
              <Check className="h-5 w-5 shrink-0" style={{ color: "#1a7a4a" }} />
              <p className="text-sm" style={{ color: "#08152e" }}>
                Free airport pickup and drop-off included with every hotel booking. Send us your flight details after booking.
              </p>
            </div>

            {/* Unlock card — gamified */}
            <div
              className="mt-4 bg-white"
              style={{
                borderRadius: 12,
                border: hotelId ? "2px solid #1a7a4a" : "2px dashed #2e7cc4",
                padding: 18,
                boxShadow: hotelId
                  ? "0 4px 16px rgba(26,122,74,0.18)"
                  : "0 2px 8px rgba(46,124,196,0.08)",
                transition: "all 350ms ease",
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex items-center justify-center shrink-0 ${hotelId ? "" : "animate-shake"}`}
                  style={{
                    width: 40,
                    height: 40,
                    backgroundColor: hotelId ? "#d4f0e0" : "#eef5ff",
                    borderRadius: 10,
                    transition: "all 350ms ease",
                    transform: hotelId ? "rotate(-8deg) scale(1.05)" : "none",
                  }}
                >
                  <Gift
                    className="h-5 w-5"
                    style={{ color: hotelId ? "#1a7a4a" : "#2e7cc4", transition: "color 350ms ease" }}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div style={{ color: "#08152e", fontWeight: 600, fontSize: 15 }}>
                      {hotelId
                        ? "Discount activated — add tours to maximise savings"
                        : "You've unlocked a travel discount"}
                    </div>
                  </div>
                  <div style={{ color: "#6b8099", fontSize: 12, marginTop: 2 }}>
                    {hotelId ? "1 step to go — add a day tour for max savings" : "Complete your trip bundle to claim it"}
                  </div>
                </div>
                <div
                  className="shrink-0 inline-flex items-center justify-center rounded-full px-2.5 py-1"
                  style={{
                    backgroundColor: hotelId ? "#1a7a4a" : "#eef5ff",
                    color: hotelId ? "#fff" : "#2e7cc4",
                    fontSize: 11,
                    fontWeight: 700,
                    transition: "all 350ms ease",
                  }}
                >
                  {hotelId ? "2 / 3" : "1 / 3"}
                </div>
              </div>

              <div
                className="mt-4"
                style={{ backgroundColor: "#f0f4f8", height: 10, borderRadius: 20, overflow: "hidden" }}
              >
                <div
                  style={{
                    height: "100%",
                    width: hotelId ? "100%" : "50%",
                    background: hotelId
                      ? "linear-gradient(90deg, #1a7a4a, #4ec07c)"
                      : "linear-gradient(90deg, #2e7cc4, #a8cfe0)",
                    transition: "width 500ms cubic-bezier(0.4, 0, 0.2, 1), background 350ms ease",
                    boxShadow: hotelId ? "0 0 8px rgba(78,192,124,0.5)" : "none",
                  }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span style={{ color: "#1a7a4a", fontWeight: 600 }}>✓ Procedure selected</span>
                <span style={{ color: "#1a7a4a", fontWeight: 600 }}>✓ Appointment booked</span>
                <span
                  style={{
                    color: hotelId ? "#1a7a4a" : "#8aa0b5",
                    fontWeight: hotelId ? 600 : 500,
                    transition: "color 350ms ease",
                  }}
                >
                  {hotelId ? "✓ Hotel selected" : "○ Add hotel to unlock"}
                </span>
              </div>

              <div
                className="mt-4 flex items-center justify-between"
                style={{
                  backgroundColor: hotelId ? "#d4f0e0" : "#f4f7fb",
                  border: hotelId ? "1px solid #1a7a4a" : "1px solid #e2e8f0",
                  borderRadius: 8,
                  padding: "12px 14px",
                  transition: "all 350ms ease",
                }}
              >
                <div>
                  <div
                    style={{
                      color: hotelId ? "#1a7a4a" : "#08152e",
                      fontWeight: 600,
                      fontSize: 13,
                      transition: "color 350ms ease",
                    }}
                  >
                    {hotelId ? "Bundle discount activated" : "Bundle discount locked"}
                  </div>
                  <div
                    style={{
                      color: hotelId ? "#3d7a5a" : "#6b8099",
                      fontSize: 11,
                      transition: "color 350ms ease",
                    }}
                  >
                    {hotelId ? "Applied to hotels + tours" : "Add any hotel to activate"}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    style={{
                      color: hotelId ? "#1a7a4a" : "#08152e",
                      fontWeight: 700,
                      fontSize: 18,
                      transition: "color 350ms ease",
                    }}
                  >
                    12% off
                  </div>
                  <div
                    style={{
                      color: hotelId ? "#3d7a5a" : "#6b8099",
                      fontSize: 10,
                      transition: "color 350ms ease",
                    }}
                  >
                    hotels + tours
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {hotels.map((h) => {
                const sel = h.id === hotelId;
                return (
                  <div
                    key={h.id}
                    className="rounded-lg bg-white overflow-hidden flex flex-col"
                    style={{ border: sel ? "2px solid #2e7cc4" : "1px solid #e2e8f0" }}
                  >
                    <div className="aspect-[16/9] overflow-hidden" style={{ backgroundColor: "#d0e4f5" }}>
                      <img
                        src={hotelImages[h.id]}
                        alt={`${h.name} hotel`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="font-medium" style={{ color: "#08152e" }}>{h.name}</div>
                      <div className="mt-1"><Stars n={h.stars} /></div>
                      <div className="mt-1 text-xs text-muted-foreground">{h.distance}</div>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="font-semibold" style={{ color: "#08152e" }}>${h.price}/night</span>
                        <span className="text-xs line-through text-muted-foreground">${h.was}</span>
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">12% off</span>
                      </div>
                      <button
                        onClick={() => setHotelId(sel ? "" : h.id)}
                        className="mt-4 rounded-md px-4 py-2 text-sm font-semibold transition-colors"
                        style={
                          sel
                            ? { backgroundColor: "#2e7cc4", color: "#fff" }
                            : { backgroundColor: "transparent", color: "#2e7cc4", border: "1px solid #2e7cc4" }
                        }
                      >
                        {sel ? "Selected" : "Select"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky summary */}
          <div className="fixed bottom-0 left-0 right-0 bg-white z-40" style={{ borderTop: "1px solid #e2e8f0" }}>
            <div className="mx-auto max-w-[1100px] px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="text-sm" style={{ color: "#08152e" }}>
                {procedure?.title.split("(")[0].trim()}
                {hotel && ` + ${hotel.name} × ${nights} ${nights === 1 ? "night" : "nights"}`} ={" "}
                <span className="font-semibold">${(procedure?.priceNum ?? 0) + hotelTotal}</span>
                {hotel && <span className="text-emerald-600 ml-2">Bundle discount: −${Math.round(hotelTotal * 0.12)}</span>}
              </div>
              <div className="flex flex-col items-end gap-1">
                <button
                  onClick={() => setStep(4)}
                  className="rounded-md px-6 py-3 text-sm font-semibold text-white"
                  style={{ backgroundColor: "#2e7cc4" }}
                >
                  Continue to day tours →
                </button>
                <button
                  onClick={() => {
                    setHotelId("");
                    setStep(4);
                  }}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Skip, no hotel needed
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {step === 4 && (
        <section style={{ backgroundColor: "#ffffff" }} className="pb-32">
          <div className="px-4 md:px-12 py-16 md:py-20 max-w-[1400px] mx-auto">
            <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
              Step 4 of 5 · Optional
            </div>
            <h2 className="mt-3 font-serif font-semibold tracking-tight" style={{ fontSize: 36, color: "#08152e" }}>
              Make it a trip you'll never forget
            </h2>

            {/* Social proof banner */}
            <div
              className="mt-6 flex items-start gap-3"
              style={{
                backgroundColor: "#eef5ff",
                borderRadius: 10,
                borderLeft: "4px solid #2e7cc4",
                padding: "14px 16px",
                marginBottom: 24,
              }}
            >
              <div
                className="flex items-center justify-center shrink-0"
                style={{ width: 36, height: 36, backgroundColor: "#ffffff", borderRadius: 8 }}
              >
                <Users className="h-4 w-4" style={{ color: "#2e7cc4" }} />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#08152e" }}>
                  Most patients add a day tour
                </div>
                <div style={{ fontSize: 14, color: "#6b8099", lineHeight: 1.5, marginTop: 2 }}>
                  Your treatment usually wraps up by day 3 — the rest of Vietnam is yours. These tours are
                  most popular with Kim Dental international patients.
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-0">
            {tours.map((t, i) => {
              const sel = selectedTours.has(t.id);
              const isExpanded = expanded.has(t.id);
              const imageLeft = i % 2 === 0;
              return (
                <div key={t.id} className="px-4 md:px-12 py-10 md:py-16 max-w-[1400px] mx-auto">
                  <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${imageLeft ? "" : "md:[direction:rtl]"}`}>
                    <div className="md:[direction:ltr]">
                      <div
                        className="aspect-[4/3] overflow-hidden rounded-lg"
                        style={{ backgroundColor: "#d0e4f5" }}
                      >
                        <img
                          src={tourImages[t.id].src}
                          alt={tourImages[t.id].alt}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="md:[direction:ltr]">
                      <span
                        className="inline-block rounded-full px-3 py-1 text-xs font-semibold text-white"
                        style={{ backgroundColor: "#2e7cc4" }}
                      >
                        {t.tag}
                      </span>
                      <h3 className="mt-3 font-serif font-semibold" style={{ fontSize: 24, color: "#08152e" }}>
                        {t.title}
                      </h3>
                      <p className="mt-3" style={{ color: "#3d5a73", fontSize: 15 }}>
                        {t.hook}
                      </p>
                      <button
                        onClick={() => toggleExpand(t.id)}
                        className="mt-2 text-sm font-semibold"
                        style={{ color: "#2e7cc4" }}
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                      <div
                        className="overflow-hidden transition-all"
                        style={{ maxHeight: isExpanded ? 400 : 0 }}
                      >
                        <p className="mt-3 text-sm" style={{ color: "#3d5a73" }}>
                          {t.blurb}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center gap-2">
                        <span className="font-semibold" style={{ color: "#2e7cc4" }}>
                          from ${t.price} per person
                        </span>
                        <span
                          className="inline-flex items-center rounded-full px-2 py-0.5"
                          style={{ backgroundColor: "#e6f7ef", color: "#1a7a4a", fontSize: 11, fontWeight: 600 }}
                        >
                          12% off
                        </span>
                      </div>
                      <button
                        onClick={() => toggleTour(t.id)}
                        className="mt-4 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors"
                        style={
                          sel
                            ? { backgroundColor: "#2e7cc4", color: "#fff", border: "1px solid #2e7cc4" }
                            : { backgroundColor: "transparent", color: "#1a3a6b", border: "1px solid #1a3a6b" }
                        }
                      >
                        {sel ? "✓ Added" : "+ Add to trip"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="px-4 py-16 text-center">
            <div className="mb-6 text-sm">
              <span style={{ color: "#6b8099" }}>Tours are optional — </span>
              <button
                onClick={() => setStep(5)}
                className="font-medium hover:underline"
                style={{ color: "#2e7cc4" }}
              >
                skip to pre-trip checklist →
              </button>
            </div>
            <button
              onClick={() => setStep(5)}
              className="inline-flex items-center justify-center gap-2 rounded-md px-10 py-4 text-base font-semibold text-white"
              style={{ backgroundColor: "#1a3a6b" }}
            >
              Continue to pre-trip prep <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {selectedTours.size > 0 && (
            <div
              className="fixed bottom-0 left-0 right-0 z-40"
              style={{ backgroundColor: "#08152e", borderTop: "2px solid #2e7cc4" }}
            >
              <div className="mx-auto max-w-[1400px] px-4 md:px-12 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>
                  {procedure?.title.split("(")[0].trim()}
                  {hotel && ` + ${hotel.name}`}
                  {` + ${selectedTours.size} tour${selectedTours.size > 1 ? "s" : ""}`}
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-white">
                    <span className="text-xs text-white/60 mr-2">Total</span>
                    <span className="font-semibold">${total.toLocaleString()}</span>
                  </div>
                  <button
                    onClick={() => setStep(5)}
                    className="rounded-md px-5 py-2.5 text-sm font-semibold text-white"
                    style={{ backgroundColor: "#2e7cc4" }}
                  >
                    Continue →
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {step === 5 && (
        <section style={{ backgroundColor: "#f4f7fb" }} className="pb-32">
          <div className="mx-auto max-w-[700px] px-4 py-16 md:py-20">
            <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
              Step 5 of 5
            </div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "#08152e" }}>
              Pre-trip prep
            </h2>
            <p className="mt-4 text-muted-foreground">
              A quick checklist to make your treatment trip smooth from arrival to departure.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "Send us your recent dental X-rays or photos (optional, helps us prepare)",
                "Forward your flight details once booked — we'll arrange free airport pickup",
                "Bring your passport, travel insurance details, and any current medications",
                "Allow 5–7 days in Vietnam for most procedures, including recovery",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-md bg-white p-4"
                  style={{ border: "1px solid #e2e8f0" }}
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#2e7cc4" }} />
                  <span className="text-sm" style={{ color: "#08152e" }}>{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => setCompleted(true)}
              className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-md px-6 py-4 text-base font-semibold text-white"
              style={{ backgroundColor: "#1a3a6b" }}
            >
              Complete booking <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

const DateField = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) => (
  <label className="flex items-center gap-2 text-sm" style={{ color: "#08152e" }}>
    <span className="font-medium">{label}:</span>
    <span className="relative inline-flex items-center">
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent border-0 p-0 text-sm focus:outline-none cursor-pointer"
        style={{ color: "#08152e" }}
      />
      <Pencil className="h-3.5 w-3.5 ml-1 text-muted-foreground" />
    </span>
  </label>
);

const ConfirmationScreen = ({
  procedure,
  branchLabel,
  doctor,
  arrival,
  departure,
  hotel,
  nights,
  selectedTourTitles,
  hotelTotal,
  toursTotal,
  discount,
  total,
  onStartOver,
}: {
  procedure: Procedure | undefined;
  branchLabel: string;
  doctor: string;
  arrival: string;
  departure: string;
  hotel: Hotel | undefined;
  nights: number;
  selectedTourTitles: string[];
  hotelTotal: number;
  toursTotal: number;
  discount: number;
  total: number;
  onStartOver?: () => void;
}) => {
  const [copied, setCopied] = useState(false);

  const procedureLine = procedure ? `${procedure.title} — ${procedure.price}` : "—";
  const hotelLine = hotel
    ? `${hotel.name} — $${hotel.price}/night × ${nights} ${nights === 1 ? "night" : "nights"} = $${hotelTotal.toLocaleString()}`
    : "Not selected";
  const toursLine = selectedTourTitles.length > 0 ? selectedTourTitles.join(", ") : "None added";

  const summaryText =
    `Kim Dental — Booking summary\n\n` +
    `Procedure: ${procedureLine}\n` +
    `Clinic: ${branchLabel}\n` +
    `Doctor: ${doctor}\n` +
    `Arrival date: ${fmtDateLong(arrival)}\n` +
    `Departure date: ${fmtDateLong(departure)}\n` +
    `Hotel: ${hotelLine}\n` +
    `Tours: ${toursLine}\n` +
    `Bundle discount (12%): -$${discount.toLocaleString()}\n` +
    `Total: $${total.toLocaleString()}\n`;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  const downloadPdf = () => {
    toast("PDF download coming soon");
  };

  const openGoogleCalendar = () => {
    const dt = arrival ? arrival.replace(/-/g, "") : "";
    const url =
      `https://calendar.google.com/calendar/r/eventedit` +
      `?text=${encodeURIComponent("Kim Dental appointment")}` +
      (dt ? `&dates=${dt}/${dt}` : "");
    window.open(url, "_blank", "noopener");
  };

  const downloadIcs = () => {
    const dt = arrival ? arrival.replace(/-/g, "") : "";
    const ics =
      `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Kim Dental//EN\r\n` +
      `BEGIN:VEVENT\r\nUID:${Date.now()}@kimdental\r\n` +
      `DTSTART;VALUE=DATE:${dt}\r\nDTEND;VALUE=DATE:${dt}\r\n` +
      `SUMMARY:Kim Dental appointment\r\n` +
      `DESCRIPTION:${procedureLine.replace(/,/g, "\\,")}\r\n` +
      `LOCATION:Kim Dental, Ho Chi Minh City\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`;
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kim-dental-appointment.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white">
      {/* Top success band */}
      <div style={{ backgroundColor: "#155f35" }} className="w-full">
        <div className="mx-auto max-w-[800px] px-4 py-12 flex flex-col items-center text-center">
          <div className="h-16 w-16 rounded-full bg-white/15 flex items-center justify-center">
            <CheckCircle2 className="text-white" style={{ width: 40, height: 40 }} />
          </div>
          <h1 className="mt-4 font-serif text-white" style={{ fontSize: 24 }}>
            Booking confirmed!
          </h1>
          <p className="mt-2 text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>
            We'll email your full itinerary within 24 hours.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[800px] px-4 py-16 md:py-20">
        {/* Summary card */}
        <div className="rounded-lg bg-white p-6" style={{ border: "1px solid #e2e8f0" }}>
          <div className="font-medium" style={{ color: "#08152e" }}>Your booking summary</div>
          <div className="mt-4">
            <SummaryRow label="Procedure" value={procedureLine} />
            <SummaryRow label="Clinic" value={branchLabel} />
            <SummaryRow label="Doctor" value={doctor || "No preference"} />
            <SummaryRow label="Arrival date" value={fmtDateLong(arrival)} />
            <SummaryRow label="Departure date" value={fmtDateLong(departure)} />
            <SummaryRow label="Hotel" value={hotelLine} />
            <SummaryRow label="Tours" value={toursLine} />
            <div className="my-2" style={{ borderTop: "0.5px solid #e2e8f0" }} />
            <SummaryRow
              label="Bundle discount (12%)"
              value={<span className="text-emerald-600">−${discount.toLocaleString()}</span>}
            />
            <div className="flex items-center justify-between py-3">
              <span className="text-sm" style={{ color: "#08152e", fontWeight: 500 }}>Total</span>
              <span style={{ color: "#08152e", fontWeight: 500, fontSize: 18 }}>
                ${total.toLocaleString()}
              </span>
            </div>
          </div>
          <p className="mt-2 text-xs italic text-muted-foreground">
            Prices are estimates. Final invoice confirmed after clinical consultation.
          </p>
        </div>

        {/* Next steps */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <NextStep
            Icon={MailCheck}
            title="Check your email"
            body="Your itinerary and payment instructions will arrive within 24 hours. Check your spam folder if you don't see it."
          />
          <NextStep
            Icon={CalendarDays}
            title="Add to calendar"
            body="Save your appointment and travel dates so you don't miss anything."
          >
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={openGoogleCalendar}
                className="rounded-full px-3 py-1.5 text-xs font-semibold"
                style={{ border: "1px solid #2e7cc4", color: "#2e7cc4" }}
              >
                Google Calendar
              </button>
              <button
                onClick={downloadIcs}
                className="rounded-full px-3 py-1.5 text-xs font-semibold"
                style={{ border: "1px solid #2e7cc4", color: "#2e7cc4" }}
              >
                Apple Calendar
              </button>
            </div>
          </NextStep>
          <NextStep
            Icon={MessageCircle}
            title="Questions? We're here"
            body="Your patient coordinator is available on WhatsApp and email throughout your trip."
          >
            <button
              className="mt-3 rounded-md px-4 py-2 text-xs font-semibold text-white"
              style={{ backgroundColor: "#2e7cc4" }}
            >
              Chat with us →
            </button>
          </NextStep>
        </div>
      </div>

      {/* Share/save row */}
      <div style={{ backgroundColor: "#f4f7fb" }}>
        <div className="mx-auto max-w-[800px] px-4 py-6 flex flex-col items-center gap-3">
          <div className="text-sm" style={{ color: "#08152e" }}>Want to share your trip plan?</div>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={copySummary}
              className="rounded-md px-4 py-2 text-sm font-semibold"
              style={{ border: "1px solid #1a3a6b", color: "#1a3a6b", backgroundColor: "transparent" }}
            >
              {copied ? "✓ Copied" : "Copy booking summary"}
            </button>
            <button
              onClick={downloadPdf}
              className="rounded-md px-4 py-2 text-sm font-semibold"
              style={{ border: "1px solid #1a3a6b", color: "#1a3a6b", backgroundColor: "transparent" }}
            >
              Download as PDF
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[800px] px-4 py-10 text-center">
        <p className="text-sm text-muted-foreground">
          Planning another trip?{" "}
          <button
            onClick={onStartOver}
            className="font-semibold"
            style={{ color: "#2e7cc4" }}
          >
            Start a new booking →
          </button>
        </p>
      </div>
    </div>
  );
};

const SummaryRow = ({ label, value }: { label: string; value: ReactNode }) => (
  <div className="flex items-start justify-between gap-4 py-3" style={{ borderTop: "0.5px solid #e2e8f0" }}>
    <span className="text-sm text-muted-foreground">{label}</span>
    <span className="text-sm text-right" style={{ color: "#08152e" }}>{value}</span>
  </div>
);

const NextStep = ({
  Icon,
  title,
  body,
  children,
}: {
  Icon: typeof CalendarDays;
  title: string;
  body: string;
  children?: ReactNode;
}) => (
  <div>
    <Icon className="h-6 w-6" style={{ color: "#2e7cc4" }} />
    <div className="mt-3 font-semibold" style={{ color: "#08152e" }}>{title}</div>
    <p className="mt-1 text-sm text-muted-foreground">{body}</p>
    {children}
  </div>
);
