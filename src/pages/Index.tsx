import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Nav } from "@/components/kim/Nav";
import { Hero } from "@/components/kim/Hero";
import { Trust } from "@/components/kim/Trust";
import { BookingWizard } from "@/components/kim/BookingWizard";
import { ChatButton } from "@/components/kim/ChatButton";

type Intent = null | "explore";

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [userIntent, setUserIntent] = useState<Intent>(null);
  const [inWizard, setInWizard] = useState(false);
  const [wizardKey, setWizardKey] = useState(0);
  const [showLeaveModal, setShowLeaveModal] = useState(false);

  const scrollTo = (id: string) => {
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleExplore = () => {
    setUserIntent("explore");
    scrollTo("trust");
  };

  const startWizard = () => {
    setInWizard(true);
    setWizardKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const exitWizard = () => {
    setInWizard(false);
    setUserIntent(null);
    setShowLeaveModal(false);
    setWizardKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogoClick = () => {
    if (inWizard) {
      setShowLeaveModal(true);
    } else {
      setUserIntent(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (searchParams.get("book") === "1") {
      setSearchParams({}, { replace: true });
      startWizard();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Nav onBook={startWizard} onLogoClick={handleLogoClick} />
      <main>
        {!inWizard && userIntent === null && <Hero onExplore={handleExplore} onBook={startWizard} />}
        {!inWizard && userIntent === "explore" && <Trust onBook={startWizard} />}
        {inWizard && <BookingWizard key={wizardKey} onExitToHome={exitWizard} />}
      </main>
      <ChatButton />

      {showLeaveModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          style={{ backgroundColor: "rgba(8, 21, 46, 0.6)" }}
        >
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
            <h3 className="font-serif text-xl font-semibold" style={{ color: "#08152e" }}>
              Leave booking?
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              You're in the middle of booking. Your selections won't be saved.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowLeaveModal(false)}
                className="rounded-md px-4 py-2.5 text-sm font-semibold"
                style={{ border: "1px solid #1a3a6b", color: "#1a3a6b" }}
              >
                Stay
              </button>
              <button
                onClick={exitWizard}
                className="rounded-md px-4 py-2.5 text-sm font-semibold text-white"
                style={{ backgroundColor: "#2e7cc4" }}
              >
                Leave anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
