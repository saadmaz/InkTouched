import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import productFrame from "@/assets/product-frame.jpg";
import productTote from "@/assets/product-tote.jpg";
import productBookmark from "@/assets/product-bookmark.jpg";
import productLettering from "@/assets/product-lettering.jpg";

const products = [
  { title: "Framed Quotes – Classic", image: productFrame, price: "LKR 2,500", category: "Wall Art", slug: "framed-quotes-classic", description: "Elegant hand-lettered quotes in a timeless frame." },
  { title: "Framed Quotes – Premium", image: productFrame, price: "LKR 3,500", category: "Wall Art", slug: "framed-quotes-premium", description: "Luxury framing with gold-leaf detail and archival paper." },
  { title: "Cotton Tote Bag", image: productTote, price: "LKR 1,800", category: "Accessories", slug: "cotton-tote", description: "Lightweight organic cotton with custom ink artwork." },
  { title: "Canvas Tote Bag", image: productTote, price: "LKR 2,200", category: "Accessories", slug: "canvas-tote", description: "Heavy-weight canvas with a hand-painted design." },
  { title: "Paper Bookmarks (Set of 3)", image: productBookmark, price: "LKR 500", category: "Stationery", slug: "paper-bookmarks", description: "Three uniquely lettered bookmarks in a gift sleeve." },
  { title: "Leather Bookmarks", image: productBookmark, price: "LKR 900", category: "Stationery", slug: "leather-bookmarks", description: "Genuine leather with gold-ink calligraphy." },
  { title: "Custom Quote Lettering", image: productLettering, price: "From LKR 1,200", category: "Art Pieces", slug: "quote-lettering", description: "Your chosen words rendered in fine art calligraphy." },
  { title: "Name Calligraphy", image: productLettering, price: "From LKR 800", category: "Art Pieces", slug: "name-calligraphy", description: "Names written in a style uniquely yours." },
];

const categories = ["All", "Wall Art", "Accessories", "Stationery", "Art Pieces"];

const Shop = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 bg-navy-muted/40 dot-pattern">
        <div className="container mx-auto text-center animate-fade-in">
          <p className="section-label mb-4">Collections</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-navy mb-5 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
          >
            Our Collections
          </h1>
          <p
            className="text-base text-foreground/50 max-w-2xl mx-auto leading-relaxed font-light"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Explore our curated selection of handcrafted, personalised gifts. Each piece is made with care and intention.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-[72px] md:top-[80px] z-40 py-4 px-4 bg-white/90 backdrop-blur-xl border-b border-silver/40">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 text-xs font-medium tracking-wide border transition-all duration-300 ${active === cat
                    ? "bg-navy text-white border-navy"
                    : "border-silver/80 text-foreground/60 hover:border-navy/40 hover:text-navy"
                  }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <div key={product.slug} className="animate-scale-in" style={{ animationDelay: `${i * 70}ms` }}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-navy-muted/40">
        <div className="container mx-auto max-w-3xl text-center">
          <h2
            className="text-4xl font-bold text-navy mb-5 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
          >
            Can't Find What You're Looking For?
          </h2>
          <p
            className="text-sm text-foreground/50 mb-8 leading-relaxed font-light"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            We specialise in custom creations. Share your vision and we'll craft something uniquely yours.
          </p>
          <Link
            to="/custom-orders"
            className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white text-sm font-medium tracking-wide hover:bg-navy-light transition-all duration-300 shadow-navy"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Request Custom Order
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Shop;
