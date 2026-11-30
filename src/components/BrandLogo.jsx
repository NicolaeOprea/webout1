import { Link } from "react-router-dom";

function BrandLogo({ to = "/", label = "gemelli", compact = false, className = "" }) {
  return (
    <Link to={to} className={`inline-flex items-center gap-3 ${className}`}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-terracotta/25 bg-cream font-serif text-lg font-bold text-terracotta shadow-sm shadow-stone/10">
        g
      </span>
      {!compact ? (
        <span className="flex flex-col leading-tight">
          <span className="brand-script text-2xl text-olive-dark md:text-3xl">gemelli</span>
        </span>
      ) : (
        <span className="font-serif text-xl font-bold text-current">{label}</span>
      )}
    </Link>
  );
}

export default BrandLogo;
