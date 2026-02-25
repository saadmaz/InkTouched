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
    <div className="group overflow-hidden bg-white border border-silver/60 shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-1.5">
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-silver-light">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.06]"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/10 transition-all duration-500" />

        {/* Wishlist button */}
        <button
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-soft opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-400"
          aria-label="Add to wishlist"
        >
          <Heart className="h-4 w-4 text-navy/70 hover:text-navy transition-colors" />
        </button>

        {/* Category badge */}
        <div className="absolute bottom-3 left-3">
          <span
            className="px-3 py-1 bg-white/90 backdrop-blur-sm text-navy text-[10px] font-semibold tracking-[0.15em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3
          className="text-lg font-semibold text-navy leading-tight mb-1.5 tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h3>
        {description && (
          <p
            className="text-xs text-foreground/50 leading-relaxed mb-3 line-clamp-2 font-light"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {description}
          </p>
        )}
        {price && (
          <p
            className="text-sm font-semibold text-navy/70 mb-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {price}
          </p>
        )}

        <Link
          to={`/custom-orders?product=${slug}`}
          className="group/btn flex items-center justify-between w-full px-4 py-2.5 border border-navy/20 text-navy text-sm font-medium tracking-wide hover:bg-navy hover:text-white hover:border-navy transition-all duration-300"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <span>Customize Now</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
