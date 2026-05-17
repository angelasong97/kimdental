import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/kim/Nav";
import { ChatButton } from "@/components/kim/ChatButton";
import drLamVinhPhuc from "@/assets/doctors/lam-vinh-phuc.webp";
import drNguyenDinhLam from "@/assets/doctors/nguyen-dinh-lam.webp";
import drNguyenThiHuyen from "@/assets/doctors/nguyen-thi-huyen.webp";
import drTranNgocQuynhAnh from "@/assets/doctors/tran-ngoc-quynh-anh.webp";

type Category = "All" | "Implants" | "Veneers & Cosmetic" | "Orthodontics" | "General";

const filters: Category[] = ["All", "Implants", "Veneers & Cosmetic", "Orthodontics", "General"];

type Doctor = {
  name: string;
  specialty: string;
  credentials: string;
  category: Exclude<Category, "All">;
  photo: string;
};

const doctors: Doctor[] = [
  {
    name: "Dr. Lam Vinh Phuc",
    specialty: "Head of Implant Department",
    credentials: "Basic Implant Certification 2017\nMaster’s Degree in Implantology and Oral Surgery 2018\nAdvanced Implant Certification 2022",
    category: "Implants",
    photo: drLamVinhPhuc,
  },
  {
    name: "Dr. Nguyen Dinh Lam",
    specialty: "Implants & Oral Surgery",
    credentials: "Graduated from the Faculty of Odonto-Stomatology – University of Medicine and Pharmacy, Huế\nImplant Certification",
    category: "Implants",
    photo: drNguyenDinhLam,
  },
  {
    name: "Dr. Nguyen Thi Huyen",
    specialty: "Porcelain Veneers & Cosmetic",
    credentials: "Implant Certification 2023\nOrthodontics Certification 2022",
    category: "Veneers & Cosmetic",
    photo: drNguyenThiHuyen,
  },
  {
    name: "Dr. Tran Ngoc Quynh Anh",
    specialty: "Invisalign & Orthodontics",
    credentials: "Implant Certification 2023\nImplant Certification",
    category: "Orthodontics",
    photo: drTranNgocQuynhAnh,
  },
];

const Doctors = () => {
  const [filter, setFilter] = useState<Category>("All");
  const visible = doctors.filter((d) => filter === "All" || d.category === filter);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Nav />
      <main>
        <section style={{ backgroundColor: "#f4f7fb" }}>
          <div className="mx-auto max-w-[1100px] px-4 py-20 md:py-28">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "#2e7cc4" }}>
                Meet the team
              </div>
              <h1 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "#08152e" }}>
                Specialists you can trust
              </h1>
              <p className="mt-4 text-muted-foreground">
                200+ doctors across our network. Every doctor holds a full practicing certificate from Vietnam's Ministry of Health.
              </p>
            </div>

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

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visible.map((d) => (
                <article
                  key={d.name + d.specialty}
                  className="rounded-lg bg-white p-5"
                  style={{ border: "1px solid #e2e8f0" }}
                >
                  <div
                    className="aspect-square rounded-lg overflow-hidden"
                    style={{ backgroundColor: "#d0e4f5" }}
                  >
                    <img
                      src={d.photo}
                      alt={`${d.name} — ${d.specialty}`}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="mt-4 font-serif text-base font-semibold" style={{ color: "#08152e" }}>
                    {d.name}
                  </h3>
                  <div className="mt-2 space-y-1.5 text-xs text-muted-foreground leading-relaxed">
                    {d.credentials.split("\n").map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                  <a href="#" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "#2e7cc4" }}>
                    View profile <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA strip */}
        <div style={{ backgroundColor: "#1a3a6b" }} className="w-full">
          <div className="mx-auto max-w-[1100px] px-4 py-10 md:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="font-serif text-2xl md:text-3xl font-semibold text-white">
              Ready to book with one of our specialists?
            </div>
            <Link
              to="/?book=1"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-md px-6 py-3 text-sm md:text-base font-semibold text-white transition-colors"
              style={{ backgroundColor: "#2e7cc4" }}
            >
              Book now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <ChatButton />
    </div>
  );
};

export default Doctors;
