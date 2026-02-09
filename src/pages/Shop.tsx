import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import productFrame from "@/assets/product-frame.jpg";
import productTote from "@/assets/product-tote.jpg";
import productBookmark from "@/assets/product-bookmark.jpg";
import productLettering from "@/assets/product-lettering.jpg";

const Shop = () => {
  const products = [
    {
      title: "Framed Quotes - Classic",
      image: productFrame,
      price: "LKR 2,500",
      category: "Wall Art",
      slug: "framed-quotes-classic",
    },
    {
      title: "Framed Quotes - Premium",
      image: productFrame,
      price: "LKR 3,500",
      category: "Wall Art",
      slug: "framed-quotes-premium",
    },
    {
      title: "Cotton Tote Bag",
      image: productTote,
      price: "LKR 1,800",
      category: "Accessories",
      slug: "cotton-tote",
    },
    {
      title: "Canvas Tote Bag",
      image: productTote,
      price: "LKR 2,200",
      category: "Accessories",
      slug: "canvas-tote",
    },
    {
      title: "Paper Bookmarks (Set of 3)",
      image: productBookmark,
      price: "LKR 500",
      category: "Stationery",
      slug: "paper-bookmarks",
    },
    {
      title: "Leather Bookmarks",
      image: productBookmark,
      price: "LKR 900",
      category: "Stationery",
      slug: "leather-bookmarks",
    },
    {
      title: "Custom Quote Lettering",
      image: productLettering,
      price: "From LKR 1,200",
      category: "Art Pieces",
      slug: "quote-lettering",
    },
    {
      title: "Name Calligraphy",
      image: productLettering,
      price: "From LKR 800",
      category: "Art Pieces",
      slug: "name-calligraphy",
    },
  ];

  const categories = ["All", "Wall Art", "Accessories", "Stationery", "Art Pieces"];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="py-20 md:py-30 px-4 bg-gradient-warm">
        <div className="container mx-auto text-center animate-fade-in">
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-primary mb-6 tracking-tight">
            Our Collections
          </h1>
          <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore our curated selection of handcrafted, personalized gifts. Each piece is made with care and intention.
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-10 px-4 border-b border-border/50 bg-background sticky top-20 md:top-24 z-40 backdrop-blur-md">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-3 rounded-full font-sans text-sm font-medium border border-border/60 hover:border-clay hover:text-clay hover:bg-clay/5 transition-all duration-300 tracking-wide"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-30 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {products.map((product, index) => (
              <div key={product.slug} className="animate-scale-in-slow" style={{ animationDelay: `${index * 80}ms` }}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Order CTA */}
      <section className="py-20 md:py-30 px-4 bg-cream/30">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-6 tracking-tight">
            Can't Find What You're Looking For?
          </h2>
          <p className="font-body text-lg text-muted-foreground mb-10 leading-relaxed">
            We specialize in custom creations. Share your vision with us, and we'll craft something uniquely yours—a gift that truly speaks from the heart.
          </p>
          <Link to="/custom-orders">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-medium hover:shadow-hover transition-all duration-300 px-12 py-7 text-lg tracking-wide">
              Request Custom Order
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Shop;

