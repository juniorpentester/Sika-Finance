import { Link } from "react-router-dom";

const SikaLogo = ({ variant = "default" }) => {
  // If variant is 'light', text is white (for dark backgrounds). Otherwise, dark green.
  const textColor = variant === "light" ? "text-white" : "text-primary";
  // The square box gets our custom 3-sided border
  const boxColor =
    variant === "light" ? "bg-white text-primary" : "bg-primary text-white";

  return (
    <Link to="/" className="flex items-center gap-3">
      <div
        className={`w-10 h-10 rounded-tr-xl rounded-tl-xl rounded-br-xl flex items-center justify-center font-bold text-xl ${boxColor}`}
      >
        S
      </div>
      <span className={`text-2xl font-bold tracking-tight ${textColor}`}>
        Sika
      </span>
    </Link>
  );
};

export default SikaLogo;
