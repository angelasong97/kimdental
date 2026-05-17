import { useState } from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";

type Category = "All" | "Implants" | "Veneers" | "Orthodontics" | "Whitening" | "General";

const filters: Category[] = ["All", "Implants", "Veneers", "Orthodontics", "Whitening", "General"];

type Procedure = {
  id: string;
  category: Exclude<Category, "All">;
  title: string;
  badge?: string;
  price: string;
  homePrice: string;
  save: string;
  description: string;
};

const procedures: Procedure[] = [
  {
    id: "implant",
    category: "Implants",
    title: "Dental implant (Safest technology)",
    badge: "Most popular",
    price: "from $680",
    homePrice: "~$3,500 at home",
    save: "Save 80%",
    description: "X-Guide robot-assisted. Titanium implant + crown. 2–3 visits over 5–7 days.",
  },
  {
    id: "veneers",
    category: "Veneers",
    title: "Porcelain veneers (SwiftPerfect)",
    price: "from $200/tooth",
    homePrice: "~$1,200 at home",
    save: "Save 83%",
    description: "E-max or zirconia. CAD/CAM 3D design. 6–10 teeth common. 3–5 day process.",
  },
  {
    id: "invisalign",
    category: "Orthodontics",
    title: "Invisalign (Optimal Align)",
    price: "from $1,600",
    homePrice: "~$6,500 at home",
    save: "Save 75%",
    description: "3D intraoral scanning. Remote check-ins post-visit available.",
  },
  {
    id: "whitening",
    category: "Whitening",
    title: "Teeth whitening (Beyond)",
    price: "from $80",
    homePrice: "~$600 at home",
    save: "Save 87%",
    description: "Beyond Whitening Accelerator. 1 session. Often combined with other treatments.",
  },
];

export const Procedures = ({
  onConfirm,
  selected,
  setSelected,
  dentist,
  setDentist,
}: {
  onConfirm: () => void;
  selected: string;
  setSelected: (id: string) => void;
  dentist: string;
  setDentist: (d: string) => void;
}) => {
  const [filter, setFilter] = useState<Category>("All");
  const [date, setDate] = useState("");

  const visible = procedures.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="procedures" className="scroll-mt-20" style={{ backgroundColor: "#f4f7fb" }}>
      <div className="mx-auto max-w-[1100px] px-4 py-20 md:py-28">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
            Procedures & pricing
          </div>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "#08152e" }}>
            Transparent pricing — no surprises
          </h2>
          <p className="mt-4 text-muted-foreground">
            All prices in USD. CAD/CAM lab in-house, German & US ceramic materials.
          </p>
        </div>

        {/* Filter pills */}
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

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {visible.map((p) => {
            const isSelected = selected === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                className="text-left rounded-lg bg-white p-6 transition-all"
                style={{
                  border: isSelected ? "2px solid #2e7cc4" : "1px solid #e2e8f0",
                  padding: isSelected ? "23px" : "24px",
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

        {/* Insurance box */}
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
            <a href="#" className="mt-2 inline-block text-sm font-semibold" style={{ color: "#2e7cc4" }}>
              Check your coverage →
            </a>
          </div>
        </div>

        {/* Booking form */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-sm font-medium" style={{ color: "#08152e" }}>Preferred arrival date</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium" style={{ color: "#08152e" }}>Dentist preference</span>
            <select
              value={dentist}
              onChange={(e) => setDentist(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
            >
              <option>No preference</option>
              <option>Dr. Lam Vinh Phuc (Implants)</option>
              <option>Dr. Nguyen Huu Nam (Implants)</option>
              <option>Dr. Pham Xuan Giang Viet</option>
            </select>
          </label>
        </div>

        <button
          onClick={onConfirm}
          className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-md px-6 py-4 text-base font-semibold text-white transition-colors"
          style={{ backgroundColor: "#1a3a6b" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#2e7cc4")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#1a3a6b")}
        >
          Confirm appointment <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
