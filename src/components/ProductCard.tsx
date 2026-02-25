import { Link } from "react-router-dom";
import { ArrowRight, Heart } from "lucide-react";

interface ProductCardProps {
  title: string;
  image: string;
  price?: string;
  category: string;
  slug: string;
  description?: string;
}

const ProductCard = ({ title, image, price, category, slug, description }: ProductCardProps) => {
  return (
    <div className="group overflow-hidden bg-white border border-silver/50 shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-2">

      {/* Silver shimmer top line */}
      <div className="h-px w-full overflow-hidden">
        <div
          className="h-full w-[200%] -translate-x-full group-hover:translate-x-0 transition-transform duration-700"
          style={{
            background: "linear-gradient(to right, transparent, hsl(210 16% 70%), hsl(0 0% 100%), hsl(210 16% 70%), transparent)",
          }}
        />
      </div>

      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-silver-light">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.07]"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/8 transition-all duration-600" />

        {/* Wishlist button */}
        <button
          className="absolute top-3 right-3 p-2 bg-white/95 backdrop-blur-sm shadow-soft opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 transition-all duration-400"
          aria-label="Add to wishlist"
        >
          <Heart className="h-3.5 w-3.5 text-navy/60 hover:text-navy transition-colors" />
        </button>

        {/* Category badge — minimal editorial */}
        <div className="absolute top-3 left-3">
          <span
            className="text-[9px] font-semibold tracking-[0.25em] uppercase text-navy/80 bg-white/90 backdrop-blur-sm px-2.5 py-1"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 pb-6">
        <h3
          className="text-xl font-semibold text-navy leading-tight mb-2 tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
        >
          {title}
        </h3>
        {description && (
          <p
            className="text-xs text-foreground/48 leading-relaxed mb-3 line-clamp-2 font-light"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            {description}
          </p>
        )}
        {price && (
          <p
            className="text-sm font-medium mb-5"
            style={{
              fontFamily: "'Inter', sans-serif",
              background: "linear-gradient(105deg, hsl(220 85% 14%), hsl(210 16% 55%))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {price}
          </p>
        )}

        <Link
          to={`/custom-orders?product=${slug}`}
          className="btn-shimmer group/btn flex items-center justify-between w-full px-4 py-3 border border-navy/18 text-navy text-[13px] font-medium tracking-wide hover:bg-navy hover:text-white hover:border-navy transition-all duration-350 overflow-hidden"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <span>Customize Now</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
