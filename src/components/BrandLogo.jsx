import { Link } from "react-router-dom";

function BrandLogo({ to = "/", label = "gemelli", compact = false, className = "" }) {
  return (
    <Link to={to} className={`inline-flex items-center gap-3 ${className}`}>
      {!compact ? (
        <span className="flex flex-col items-center leading-none text-olive-dark">
          <span className="font-serif text-[10px] font-bold">DA</span>
          <span className="brand-script text-4xl">gemelli</span>
          <span className="text-[8px] font-bold uppercase text-terracotta">Trattoria &amp; Pizzeria</span>
        </span>
      ) : (
        <span className="font-serif text-xl font-bold text-current">{label}</span>
      )}
    </Link>
  );
}

export default BrandLogo;
