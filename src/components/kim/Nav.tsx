import { Link, useNavigate } from "react-router-dom";
import { KimLogo } from "./Logo";

export const Nav = ({
  onBook,
  onLogoClick,
}: {
  onBook?: () => void;
  onLogoClick?: () => void;
}) => {
  const navigate = useNavigate();

  const handleBookClick = () => {
    if (onBook) {
      onBook();
    } else {
      navigate("/?book=1");
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onLogoClick) {
      onLogoClick();
    } else {
      navigate("/");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur supports-[backdrop-filter]:bg-navy/80 border-b border-white/5">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <KimLogo onClick={handleLogoClick} />
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
          <Link to="/?book=1" className="hover:text-white transition-colors">Procedures</Link>
          <Link to="/doctors" className="hover:text-white transition-colors">Our Doctors</Link>
          <Link to="/about" className="hover:text-white transition-colors">About</Link>
          <Link to="/faq" className="hover:text-white transition-colors">FAQ</Link>
        </nav>
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-1 rounded-lg blur-md opacity-70 animate-pulse"
            style={{
              background:
                "linear-gradient(90deg, #2e7cc4, #6cc1ff, #a8cfe0, #2e7cc4)",
            }}
          />
          <button
            onClick={handleBookClick}
            className="relative inline-flex items-center rounded-md px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            style={{
              background: "linear-gradient(90deg, #2e7cc4, #4a9be0)",
              boxShadow:
                "0 0 0 1px rgba(255,255,255,0.15) inset, 0 8px 24px -6px rgba(46,124,196,0.7)",
            }}
          >
            Book now
          </button>
        </div>
      </div>
    </header>
  );
};
