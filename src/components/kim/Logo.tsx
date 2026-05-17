import kimLogo from "@/assets/kim-logo.png";

export const KimLogo = ({
  className = "",
  onClick,
}: {
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex items-center gap-3 ${className}`}
    aria-label="Kim Dental home"
  >
    <img src={kimLogo} alt="Kim Dental" className="h-10 w-auto" />
    <span className="font-serif text-white text-xl font-semibold tracking-tight">
      Kim Dental
    </span>
  </button>
);