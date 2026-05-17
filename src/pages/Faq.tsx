import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Nav } from "@/components/kim/Nav";
import { ChatButton } from "@/components/kim/ChatButton";

type Category =
  | "All"
  | "Planning your trip"
  | "Procedures"
  | "Costs & insurance"
  | "After your visit"
  | "Safety & accreditation";

const tabs: Category[] = [
  "All",
  "Planning your trip",
  "Procedures",
  "Costs & insurance",
  "After your visit",
  "Safety & accreditation",
];

type QA = { q: string; a: string; category: Exclude<Category, "All"> };

const faqs: QA[] = [
  { category: "Planning your trip", q: "How far in advance should I book?", a: "We recommend booking at least 4–6 weeks in advance, especially for implant cases which require multiple visits. For veneers and whitening, 2 weeks is usually sufficient." },
  { category: "Planning your trip", q: "How long do I need to stay in Vietnam?", a: "It depends on your treatment. Whitening and simple procedures: 1–2 days. Veneers: 4–6 days. Implants: 5–7 days for the initial visit, with a follow-up visit 3–6 months later for the final crown." },
  { category: "Planning your trip", q: "Do you offer airport pickup?", a: "Yes — free airport transfer is included with every booking. Just send us your flight details and our team will be there to meet you." },
  { category: "Planning your trip", q: "Can you help me book a hotel?", a: "Yes. Through our Vntrip partnership, we offer exclusive discounted rates on hotels near our clinics, bundled with your treatment. See our Travel Bundle after booking." },

  { category: "Procedures", q: "Are the materials you use the same quality as in my home country?", a: "Yes. We use ceramic materials sourced from Germany and the United States, fabricated in our own ISO 13485:2016 certified lab using CAD/CAM 3D technology." },
  { category: "Procedures", q: "What implant systems do you use?", a: "We work with leading international implant systems and use X-Guide robotic guidance for precision placement. Ask your coordinator for specific brand options at consultation." },
  { category: "Procedures", q: "Can I get a treatment plan before I arrive?", a: "Yes — send us your X-rays, photos, and a description of what you're looking for. We'll provide a free preliminary treatment plan and cost estimate by email before you book." },

  { category: "Costs & insurance", q: "Why is dental care so much cheaper in Vietnam?", a: "Lower operating costs and government healthcare pricing structures — not lower quality. We use the same materials and technology as top clinics in Australia, the UK, and the US." },
  { category: "Costs & insurance", q: "Can I claim on my insurance?", a: "Many international insurers partially reimburse dental treatment abroad. We provide full itemized receipts, X-rays, and supporting documentation to help you file a claim." },
  { category: "Costs & insurance", q: "What payment methods do you accept?", a: "Cash (USD, VND), bank transfer, and major credit/debit cards. We use a 50% deposit on booking, remainder before final treatment." },

  { category: "After your visit", q: "What warranty do you offer?", a: "Implants: 5-year warranty. Crowns and veneers: 2-year warranty. Warranty is valid at any Kim Dental clinic and includes free annual check-ups." },
  { category: "After your visit", q: "What if I have a problem after I return home?", a: "Our international patient coordinators are available by WhatsApp and email. For structural issues covered under warranty, we'll arrange a solution — either at a partner clinic near you or with a return visit." },

  { category: "Safety & accreditation", q: "Is it safe to have dental work done in Vietnam?", a: "Kim Dental operates one-way sterilization rooms with Class B autoclaves, separate clean and dirty zones, and multi-step instrument processing. We are ISO 9001:2015 certified and ranked #1 by the HCMC Department of Health in 2025." },
  { category: "Safety & accreditation", q: "Are your doctors qualified?", a: "All Kim Dental doctors hold full practicing certificates from Vietnam's Ministry of Health. Many hold Specialist Level I qualifications and have trained internationally — including in Australia, Germany, and the US." },
];

const Faq = () => {
  const [tab, setTab] = useState<Category>("All");
  const [open, setOpen] = useState<Set<number>>(new Set());

  const visible = faqs.filter((f) => tab === "All" || f.category === tab);

  const toggle = (i: number) => {
    setOpen((s) => {
      const next = new Set(s);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Nav />
      <main>
        <section style={{ backgroundColor: "#f4f7fb" }}>
          <div className="mx-auto max-w-[800px] px-4 py-20 md:py-28">
            <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
              FAQ
            </div>
            <h1 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "#08152e" }}>
              Everything you need to know
            </h1>
            <p className="mt-4 text-muted-foreground">
              Can't find your answer?{" "}
              <a href="#" className="font-medium" style={{ color: "#2e7cc4" }}>
                Chat with our patient coordinators
              </a>
              .
            </p>

            {/* Tabs */}
            <div className="mt-8 flex flex-wrap gap-2">
              {tabs.map((t) => {
                const active = t === tab;
                return (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className="rounded-full px-4 py-2 text-sm font-medium transition-colors border"
                    style={
                      active
                        ? { backgroundColor: "#1a3a6b", color: "#fff", borderColor: "#1a3a6b" }
                        : { backgroundColor: "#fff", color: "#3d5a73", borderColor: "#e2e8f0" }
                    }
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            {/* Accordion */}
            <div className="mt-8 rounded-lg bg-white" style={{ border: "1px solid #e2e8f0" }}>
              {visible.map((f, i) => {
                const isOpen = open.has(i);
                return (
                  <div key={f.q} className={i === visible.length - 1 ? "" : "border-b"} style={{ borderColor: "#e2e8f0" }}>
                    <button
                      onClick={() => toggle(i)}
                      className="w-full flex items-center justify-between gap-4 text-left px-5 py-4"
                    >
                      <span className="font-medium" style={{ color: "#08152e" }}>{f.q}</span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 transition-transform"
                        style={{ color: "#3d5a73", transform: isOpen ? "rotate(180deg)" : "rotate(0)" }}
                      />
                    </button>
                    <div
                      className="grid transition-all duration-300 ease-out"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-[15px]" style={{ color: "#3d5a73", lineHeight: 1.8 }}>
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <div style={{ backgroundColor: "#1a3a6b" }} className="w-full">
          <div className="mx-auto max-w-[1100px] px-4 py-10 md:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="font-serif text-2xl md:text-3xl font-semibold text-white">
              Still have questions?
            </div>
            <button
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-md px-6 py-3 text-sm md:text-base font-semibold text-white transition-colors"
              style={{ backgroundColor: "#2e7cc4" }}
            >
              <MessageCircle className="h-4 w-4" /> Chat with a coordinator →
            </button>
          </div>
        </div>
      </main>
      <ChatButton />
    </div>
  );
};

export default Faq;
