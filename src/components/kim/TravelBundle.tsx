import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Building2,
  Map as MapIcon,
  Plane,
  ExternalLink,
  CalendarPlus,
  Umbrella,
  Lamp,
  Ship,
  Bike,
  Minus,
  Plus,
  Star,
} from "lucide-react";

type Hotel = {
  id: string;
  name: string;
  stars: number;
  distance: string;
  price: number;
  was: number;
};

const hotels: Hotel[] = [
  { id: "caravelle", name: "Caravelle Saigon", stars: 5, distance: "0.4km from clinic", price: 89, was: 101 },
  { id: "liberty", name: "Liberty Central", stars: 4, distance: "0.8km from clinic", price: 52, was: 59 },
  { id: "buiVien", name: "Bui Vien Boutique", stars: 3, distance: "1.2km from clinic", price: 28, was: 32 },
];

type Tour = { id: string; Icon: typeof Umbrella; title: string; description: string; price: number };

const tours: Tour[] = [
  { id: "danang", Icon: Umbrella, title: "Da Nang beach escape", description: "Flight + 2 nights. Relax while your treatment settles.", price: 180 },
  { id: "hoian", Icon: Lamp, title: "Hoi An ancient town", description: "Day trip. Lanterns, tailor shops, riverside dining.", price: 45 },
  { id: "halong", Icon: Ship, title: "Ha Long Bay cruise", description: "2-day UNESCO cruise. Book early for best cabins.", price: 220 },
  { id: "streetfood", Icon: Bike, title: "HCMC street food tour", description: "Evening motorbike tour. 8 stops, local guide.", price: 35 },
];

const procedurePrices: Record<string, { label: string; price: number }> = {
  implant: { label: "Dental implant", price: 680 },
  veneers: { label: "Porcelain veneers", price: 200 },
  invisalign: { label: "Invisalign", price: 1600 },
  whitening: { label: "Teeth whitening", price: 80 },
};

const Stars = ({ n }: { n: number }) => (
  <div className="flex gap-0.5 text-amber-400">
    {Array.from({ length: n }).map((_, i) => (
      <Star key={i} className="h-3.5 w-3.5 fill-current" />
    ))}
  </div>
);

export const TravelBundle = ({
  procedureId,
  dentist,
}: {
  procedureId: string;
  dentist: string;
}) => {
  const [hotelId, setHotelId] = useState<string>("caravelle");
  const [nights, setNights] = useState(3);
  const [selectedTours, setSelectedTours] = useState<Set<string>>(new Set());

  const procedure = procedurePrices[procedureId] ?? procedurePrices.implant;
  const dentistDisplay = dentist === "No preference" ? "Dr. Lam Vinh Phuc" : dentist.replace(/\s*\(.*\)$/, "");
  const hotel = hotels.find((h) => h.id === hotelId)!;

  const toggleTour = (id: string) => {
    setSelectedTours((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const { hotelTotal, toursTotal, subtotal, discount, total, separateTotal } = useMemo(() => {
    const hotelTotal = hotel.price * nights;
    const hotelWasTotal = hotel.was * nights;
    const toursTotal = tours.filter((t) => selectedTours.has(t.id)).reduce((s, t) => s + t.price, 0);
    const subtotal = procedure.price + hotelTotal + toursTotal;
    const discount = Math.round((hotelTotal + toursTotal) * 0.12);
    const total = subtotal - discount;
    const separateTotal = procedure.price + hotelWasTotal + toursTotal;
    return { hotelTotal, toursTotal, subtotal, discount, total, separateTotal };
  }, [hotel, nights, selectedTours, procedure]);

  const savings = separateTotal - total;

  return (
    <div id="travel-bundle" className="scroll-mt-20">
      {/* Confirmation bar */}
      <div style={{ backgroundColor: "#155f35" }} className="w-full">
        <div className="mx-auto max-w-[1100px] px-4 py-5 flex items-start gap-4">
          <CheckCircle2 className="h-7 w-7 text-white shrink-0 mt-0.5" />
          <div className="text-white">
            <div className="font-medium">Appointment confirmed</div>
            <div className="text-sm text-white/80 mt-0.5">
              {dentistDisplay} · {procedure.label} · Kim Dental District 1, HCMC · 8:00am
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
              Complete your trip
            </div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "#08152e" }}>
              Now let's plan the fun part
            </h2>
            <p className="mt-4 text-muted-foreground">
              Exclusive rates for Kim Dental patients, powered by Vntrip.
            </p>
          </div>

          {/* Urgency banner */}
          <div
            className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-lg px-5 py-4"
            style={{ backgroundColor: "#fffbea", border: "1px solid #e8c840" }}
          >
            <div className="text-sm text-amber-900">
              Bundle discount active: <span className="font-bold text-amber-800">extra 12% off</span> all hotels & tours when booked today
            </div>
            <span className="self-start sm:self-auto rounded-full px-3 py-1 text-xs font-semibold text-amber-800" style={{ backgroundColor: "#fffbea", border: "1px solid #e8c840" }}>
              Expires in 24h
            </span>
          </div>

          {/* Hotels */}
          <div className="mt-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
              <Building2 className="h-4 w-4" /> Choose your hotel
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {hotels.map((h) => {
                const sel = h.id === hotelId;
                return (
                  <button
                    key={h.id}
                    onClick={() => setHotelId(h.id)}
                    className="text-left rounded-lg bg-white overflow-hidden"
                    style={{ border: sel ? "2px solid #2e7cc4" : "1px solid #e2e8f0" }}
                  >
                    <div className="aspect-[16/10] flex items-center justify-center" style={{ backgroundColor: "#dbe4ec" }}>
                      <Building2 className="h-10 w-10 text-slate-400" />
                    </div>
                    <div className="p-4">
                      <div className="font-semibold" style={{ color: "#08152e" }}>{h.name}</div>
                      <div className="mt-1"><Stars n={h.stars} /></div>
                      <div className="mt-1 text-xs text-muted-foreground">{h.distance}</div>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="font-semibold" style={{ color: "#08152e" }}>${h.price}/night</span>
                        <span className="text-xs line-through text-muted-foreground">${h.was}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center gap-4">
              <span className="text-sm font-medium" style={{ color: "#08152e" }}>Number of nights</span>
              <div className="inline-flex items-center rounded-md border border-border bg-white">
                <button onClick={() => setNights((n) => Math.max(1, n - 1))} className="px-3 py-2 hover:bg-muted">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 py-2 text-sm font-semibold min-w-[2.5rem] text-center">{nights}</span>
                <button onClick={() => setNights((n) => n + 1)} className="px-3 py-2 hover:bg-muted">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Tours */}
          <div className="mt-12">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
              <MapIcon className="h-4 w-4" /> Add day tours
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {tours.map((t) => {
                const sel = selectedTours.has(t.id);
                return (
                  <button
                    key={t.id}
                    onClick={() => toggleTour(t.id)}
                    className="text-left rounded-lg bg-white p-5 flex gap-4 items-start"
                    style={{ border: sel ? "2px solid #2e7cc4" : "1px solid #e2e8f0" }}
                  >
                    <div className="h-11 w-11 inline-flex items-center justify-center rounded-lg shrink-0" style={{ backgroundColor: "#eef5ff", color: "#2e7cc4" }}>
                      <t.Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold" style={{ color: "#08152e" }}>{t.title}</div>
                      <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
                      <div className="mt-2 text-sm font-semibold" style={{ color: "#08152e" }}>from ${t.price}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Flights */}
          <div className="mt-12">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
              <Plane className="h-4 w-4" /> Flights + transfers
            </div>
            <div className="mt-4 rounded-lg bg-white p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3" style={{ border: "1px solid #e2e8f0" }}>
              <div>
                <div className="font-semibold" style={{ color: "#08152e" }}>Free airport pickup included</div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Complimentary with any hotel booking. Search flights for Kim Dental partner rates.
                </p>
              </div>
              <a href="#" className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "#2e7cc4" }}>
                Search flights <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Savings summary */}
          <div className="mt-12 rounded-lg p-6" style={{ backgroundColor: "#1a3a6b" }}>
            <div className="space-y-2.5 text-sm">
              <Row label={procedure.label} value={`$${procedure.price.toLocaleString()}`} />
              <Row label={`${hotel.name} × ${nights} ${nights === 1 ? "night" : "nights"}`} value={`$${hotelTotal.toLocaleString()}`} />
              {tours.filter((t) => selectedTours.has(t.id)).map((t) => (
                <Row key={t.id} label={t.title} value={`$${t.price}`} />
              ))}
              <Row label="Bundle discount (12%)" value={`−$${discount.toLocaleString()}`} green />
            </div>
            <div className="my-4 h-px bg-white/15" />
            <div className="flex items-center justify-between text-white font-medium">
              <span>Total</span>
              <span>${total.toLocaleString()}</span>
            </div>
            <div className="mt-2 text-sm text-emerald-300">
              Bundle saves you ${Math.max(0, savings).toLocaleString()} vs. booking separately
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              className="inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold transition-colors"
              style={{ border: "1px solid #1a3a6b", color: "#1a3a6b", backgroundColor: "transparent" }}
            >
              <CalendarPlus className="h-4 w-4" /> Add to calendar
            </button>
            <button
              className="inline-flex items-center justify-center rounded-md px-6 py-3.5 text-sm font-semibold text-white transition-colors"
              style={{ backgroundColor: "#2e7cc4" }}
            >
              Confirm & pay deposit →
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            Hotels & tours powered by <span style={{ color: "#2e7cc4" }} className="font-semibold">Vntrip</span> — Vietnam's leading travel platform
          </p>
        </div>
      </section>
    </div>
  );
};

const Row = ({ label, value, green }: { label: string; value: string; green?: boolean }) => (
  <div className="flex items-center justify-between">
    <span className="text-white/70">{label}</span>
    <span className={green ? "text-emerald-300 font-medium" : "text-white"}>{value}</span>
  </div>
);
