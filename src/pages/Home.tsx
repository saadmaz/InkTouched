import { Link } from "react-router-dom";
import { ArrowRight, Gem, Pencil, Package, Quote } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroBanner from "@/assets/hero-banner.jpg";
import productFrame from "@/assets/product-frame.jpg";
import productTote from "@/assets/product-tote.jpg";
import productBookmark from "@/assets/product-bookmark.jpg";
import productLettering from "@/assets/product-lettering.jpg";
import aboutWorkspace from "@/assets/about-workspace.jpg";

const Home = () => {
  const featuredProducts = [
    {
      title: "Framed Quotes",
      image: productFrame,
      price: "From LKR 2,500",
      category: "Wall Art",
      slug: "framed-quotes",
      description: "Hand-lettered quotes elegantly framed — a timeless piece for any space.",
    },
    {
      title: "Custom Tote Bags",
      image: productTote,
      price: "From LKR 1,800",
      category: "Accessories",
      slug: "tote-bags",
      description: "Personalised ink artwork on premium canvas — carry something meaningful.",
    },
    {
      title: "Handmade Bookmarks",
      image: productBookmark,
      price: "From LKR 500",
      category: "Stationery",
      slug: "bookmarks",
      description: "Delicate calligraphy bookmarks crafted for the readers in your life.",
    },
  ];

  const categories = [
    {
      title: "Framed Artworks",
      subtext: "Words worth displaying",
      image: productFrame,
      path: "/shop?category=frames",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      title: "Custom Lettering",
      subtext: "Your words, our craft",
      image: productLettering,
      path: "/shop?category=lettering",
      span: "",
    },
    {
      title: "Tote Bags",
      subtext: "Wear the sentiment",
      image: productTote,
      path: "/shop?category=totes",
      span: "",
    },
    {
      title: "Bookmarks & Stationery",
      subtext: "Small gifts, deep meaning",
      image: productBookmark,
      path: "/shop?category=stationery",
      span: "md:col-span-2",
    },
  ];

  const process = [
    {
      step: "01",
      icon: Gem,
      title: "Concept",
      description:
        "Share your story, your words, and your vision. We listen carefully to understand the emotion behind the gift.",
    },
    {
      step: "02",
      icon: Pencil,
      title: "Craft",
      description:
        "Our artisans hand-letter each piece with intention. Every stroke is deliberate, every detail considered.",
    },
    {
      step: "03",
      icon: Package,
      title: "Presentation",
      description:
        "Your gift is wrapped in signature packaging — as beautiful as the piece inside. Ready to touch hearts.",
    },
  ];

  const testimonials = [
    {
      text: "The attention to detail is extraordinary. Each stroke feels personal and intentional. This isn't just a gift — it's a keepsake.",
      author: "Sarah M.",
      location: "Colombo",
      initial: "S",
    },
    {
      text: "I ordered a custom quote for my best friend's birthday. The calligraphy was breathtaking. She cried when she opened it.",
      author: "Priya L.",
      location: "Kandy",
      initial: "P",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="relative h-[85vh] min-h-[580px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-[1.03]"
          style={{ backgroundImage: `url(${heroBanner})` }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/30 via-navy/50 to-navy/80" />

        {/* Dot texture overlay */}
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(rgba(217,225,232,0.4) 1px, transparent 1px)",
            backgroundSize: "28px 28px"
          }}
        />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Pre-label */}
          <div className="animate-fade-in flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-12 bg-silver/60" />
            <span
              className="text-xs text-white/60 tracking-[0.3em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Bespoke Gift Studio
            </span>
            <div className="h-px w-12 bg-silver/60" />
          </div>

          {/* Main Heading */}
          <h1
            className="animate-fade-in-up text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-bold leading-[1.05] tracking-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
          >
            Gifts that speak{" "}
            <em className="italic font-semibold text-silver/90">from the heart.</em>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-fade-in-up-delay-1 text-base md:text-lg text-white/65 mb-10 max-w-2xl mx-auto leading-relaxed font-light"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Transform your words into bespoke, artisan-crafted gifts. Each piece is hand-lettered, thoughtfully designed, and beautifully presented.
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up-delay-2 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/shop"
              className="btn-navy px-8 py-4 bg-white text-navy text-sm font-semibold tracking-wide hover:bg-silver-light transition-all duration-300 shadow-premium"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Explore Collections
            </Link>
            <Link
              to="/custom-orders"
              className="px-8 py-4 border border-white/40 text-white text-sm font-medium tracking-wide hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Create Custom Gift
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-5 h-9 border border-white/30 rounded-full flex items-start justify-center p-1.5">
            <div className="w-0.5 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* ── Brand Story ── */}
      <section className="py-24 md:py-32 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <div className="animate-fade-in">
            <Quote className="h-8 w-8 text-navy/20 mx-auto mb-6 rotate-180" />
            <blockquote
              className="text-2xl md:text-3xl lg:text-4xl text-navy font-semibold leading-snug mb-8 tracking-tight italic"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
            >
              "Every word holds meaning. Every gift should tell a story."
            </blockquote>
            <p
              className="text-base text-foreground/55 leading-relaxed mb-8 font-light"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              At InkTouched, we believe in the power of handwritten words. Each piece is carefully crafted to capture your emotions and create lasting memories. We don't mass-produce — we create with intention, one piece at a time.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:gap-3 transition-all duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Discover Our Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Category Grid ── */}
      <section className="py-20 md:py-28 px-4 dot-pattern">
        <div className="container mx-auto">
          <div className="text-center mb-14 animate-fade-in">
            <p className="section-label mb-4">Collections</p>
            <h2
              className="text-4xl md:text-5xl font-bold text-navy tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
            >
              Curated for Every Occasion
            </h2>
            <p
              className="text-base text-foreground/50 mt-4 max-w-xl mx-auto font-light"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              Each collection is thoughtfully designed to help you express what words alone cannot
            </p>
          </div>

          {/* Asymmetric Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 max-w-5xl mx-auto">
            {categories.map((cat, i) => (
              <Link
                key={cat.title}
                to={cat.path}
                className={`group relative overflow-hidden bg-navy-muted animate-scale-in ${cat.span} ${i === 0 ? "aspect-[4/3] md:aspect-auto" : "aspect-[4/3]"}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent transition-all duration-500 group-hover:from-navy/90" />

                {/* Text */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p
                    className="text-xs text-silver/70 tracking-[0.2em] uppercase mb-2 font-medium"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {cat.subtext}
                  </p>
                  <div className="flex items-center justify-between">
                    <h3
                      className="text-xl md:text-2xl font-bold text-white tracking-tight"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {cat.title}
                    </h3>
                    <div className="flex items-center justify-center w-8 h-8 border border-white/30 rounded-full transition-all duration-300 group-hover:bg-white group-hover:border-white">
                      <ArrowRight
                        className="h-3.5 w-3.5 text-white transition-all duration-300 group-hover:text-navy group-hover:translate-x-0.5"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-navy/25 text-navy text-sm font-medium tracking-wide hover:bg-navy hover:text-white hover:border-navy transition-all duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              View All Collections
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-20 md:py-28 px-4 bg-silver-light/40">
        <div className="container mx-auto">
          <div className="text-center mb-14 animate-fade-in">
            <p className="section-label mb-4">Featured</p>
            <h2
              className="text-4xl md:text-5xl font-bold text-navy tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
            >
              Most Loved Pieces
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {featuredProducts.map((product, index) => (
              <div
                key={product.slug}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process Section ── */}
      <section className="py-24 md:py-32 px-4 relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-navy-muted/40 -skew-x-6 origin-top hidden lg:block" />

        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left: heading + image */}
            <div className="animate-fade-in">
              <p className="section-label mb-4">The Process</p>
              <h2
                className="text-4xl md:text-5xl font-bold text-navy tracking-tight mb-6"
                style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
              >
                From concept{" "}
                <em className="italic font-semibold text-navy/60">to keepsake.</em>
              </h2>
              <p
                className="text-sm text-foreground/50 leading-relaxed font-light mb-8"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
              >
                Our process is as personal as the gifts we create. We collaboratively design each piece with you, ensuring it captures exactly what you wish to express.
              </p>
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={aboutWorkspace}
                  alt="InkTouched workspace"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 border border-navy/10" />
              </div>
            </div>

            {/* Right: steps */}
            <div className="flex flex-col gap-10">
              {process.map((step, i) => (
                <div
                  key={step.step}
                  className="group flex gap-6 animate-fade-in-up"
                  style={{ animationDelay: `${i * 150}ms` }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 border border-navy/20 flex items-center justify-center group-hover:bg-navy group-hover:border-navy transition-all duration-400">
                      <step.icon
                        className="h-5 w-5 text-navy/60 group-hover:text-white transition-colors duration-400"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className="text-[10px] font-bold tracking-[0.2em] text-navy/30 uppercase"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Step {step.step}
                      </span>
                      <div className="h-px flex-1 bg-silver/60" />
                    </div>
                    <h3
                      className="text-xl font-bold text-navy mb-2 tracking-tight"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-sm text-foreground/50 leading-relaxed font-light"
                      style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 md:py-28 px-4 bg-silver-light/50">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-14 animate-fade-in">
            <p className="section-label mb-4">Testimonials</p>
            <h2
              className="text-4xl md:text-5xl font-bold text-navy tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
            >
              Stories from Our Community
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white border-l-2 border-l-navy border border-silver/40 p-8 shadow-soft hover:shadow-medium transition-all duration-400 animate-fade-in"
                style={{ animationDelay: `${i * 200}ms` }}
              >
                <Quote className="h-6 w-6 text-navy/20 mb-4 rotate-180" />
                <p
                  className="text-base text-foreground/70 leading-relaxed italic mb-6 font-light"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                >
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-navy flex items-center justify-center rounded-full">
                    <span
                      className="text-white text-sm font-bold"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {t.initial}
                    </span>
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold text-navy"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {t.author}
                    </p>
                    <p
                      className="text-xs text-foreground/40"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="relative py-24 md:py-32 px-4 bg-navy overflow-hidden">
        {/* Subtle dot pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(rgba(217,225,232,0.5) 1px, transparent 1px)",
            backgroundSize: "28px 28px"
          }}
        />
        {/* Long shadow lines */}
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-[1px] bg-gradient-to-r from-transparent to-silver/20 rotate-12" />
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-[1px] bg-gradient-to-l from-transparent to-silver/20 -rotate-12" />

        <div className="relative z-10 container mx-auto text-center max-w-3xl animate-fade-in">
          <p className="text-xs text-silver/50 tracking-[0.25em] uppercase mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
            Begin Your Journey
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
          >
            Ready to Create{" "}
            <em className="italic font-semibold text-silver/70">Something Special?</em>
          </h2>
          <p
            className="text-sm md:text-base text-white/50 mb-10 leading-relaxed font-light"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Let us bring your words to life with artisan craftsmanship and heartfelt attention to every detail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/custom-orders"
              className="btn-navy px-8 py-4 bg-white text-navy text-sm font-semibold tracking-wide hover:bg-silver-light transition-all duration-300 shadow-premium"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Start Your Custom Order
            </Link>
            <Link
              to="/shop"
              className="px-8 py-4 border border-white/25 text-white/80 text-sm font-medium tracking-wide hover:bg-white/10 hover:text-white transition-all duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Browse Collections
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
