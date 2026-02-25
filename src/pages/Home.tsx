import { Link } from "react-router-dom";
import { ArrowRight, Gem, Pencil, Package, Quote } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroBanner from "@/assets/hero-banner.jpg";
import productFrame from "@/assets/product-frame.jpg";
import productTote from "@/assets/product-tote.jpg";
import productBookmark from "@/assets/product-bookmark.jpg";
import productLettering from "@/assets/product-lettering.jpg";
import aboutWorkspace from "@/assets/about-workspace.jpg";

/* ── Framer Motion Variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.34, 1.56, 0.64, 1] },
  },
};

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroSubtitleY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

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
      className: "md:col-span-2 md:row-span-2",
    },
    {
      title: "Custom Lettering",
      subtext: "Your words, our craft",
      image: productLettering,
      path: "/shop?category=lettering",
      className: "",
    },
    {
      title: "Tote Bags",
      subtext: "Wear the sentiment",
      image: productTote,
      path: "/shop?category=totes",
      className: "",
    },
    {
      title: "Bookmarks & Stationery",
      subtext: "Small gifts, deep meaning",
      image: productBookmark,
      path: "/shop?category=stationery",
      className: "md:col-span-2",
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
    <div className="min-h-screen" style={{ backgroundColor: "hsl(0 0% 98%)" }}>
      <Navbar />

      {/* ── Hero Section ── */}
      <section
        ref={heroRef}
        className="relative h-[95vh] min-h-[640px] flex items-center justify-center overflow-hidden"
      >
        {/* Parallax Background Image */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroBanner})`,
            scale: heroImageScale,
          }}
        />

        {/* Layered Overlay — lightened so image breathes */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/15 via-navy/30 to-navy/55" />

        {/* Fine dot texture */}
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: "radial-gradient(rgba(210,218,230,0.6) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />

        {/* Hero Content — no heavy glass card, just clean text */}
        <div className="relative z-10 px-4 max-w-5xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mx-auto max-w-4xl">
            {/* Pre-label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center justify-center gap-4 mb-8"
            >
              <div className="h-px w-16 bg-white/30" />
              <span
                className="text-[10px] text-white/55 tracking-[0.4em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Bespoke Gift Studio
              </span>
              <div className="h-px w-16 bg-white/30" />
            </motion.div>

            {/* Oversized Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] text-white font-bold leading-[1.02] mb-6"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.04em" }}
            >
              Gifts that speak
              <br />
              <em
                className="font-medium not-italic"
                style={{
                  fontStyle: "italic",
                  background: "linear-gradient(105deg, rgba(255,255,255,0.7), rgba(210,218,232,1), rgba(255,255,255,0.85))",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "shimmerMove 3.5s linear infinite",
                }}
              >
                from the heart.
              </em>
            </motion.h1>

            {/* Subtitle with parallax */}
            <motion.p
              style={{ y: heroSubtitleY }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="text-sm md:text-base text-white/55 mb-10 max-w-2xl mx-auto leading-loose font-light tracking-wide"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              Transform your words into bespoke, artisan-crafted gifts. Each piece is hand-lettered,
              thoughtfully designed, and beautifully presented.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/shop"
                className="btn-shimmer px-8 py-4 bg-white text-navy text-[13px] font-semibold tracking-widest uppercase hover:bg-silver-light transition-all duration-300 shadow-premium"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Explore Collections
              </Link>
              <Link
                to="/custom-orders"
                className="px-8 py-4 border border-white/30 text-white text-[13px] font-medium tracking-widest uppercase hover:bg-white/12 transition-all duration-300 backdrop-blur-sm"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Create Custom Gift
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-5 h-9 border border-white/25 rounded-full flex items-start justify-center p-1.5">
            <div className="w-0.5 h-2.5 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* ── Brand Story ── */}
      <section className="py-28 md:py-40 px-4 relative overflow-hidden">
        {/* Decorative giant quote mark */}
        <div
          className="absolute -top-4 left-1/2 -translate-x-1/2 text-[22rem] leading-none select-none pointer-events-none font-bold animate-breathe"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "hsl(220 85% 14% / 0.035)",
            userSelect: "none",
          }}
        >
          "
        </div>

        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={fadeUp} custom={0} className="flex items-center justify-center gap-4 mb-10">
              <div className="h-px w-12 bg-silver/60" />
              <p className="section-label">Our Philosophy</p>
              <div className="h-px w-12 bg-silver/60" />
            </motion.div>

            <motion.blockquote
              variants={fadeUp}
              custom={0.1}
              className="text-3xl md:text-4xl lg:text-5xl text-navy font-semibold leading-tight mb-10 italic"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.025em" }}
            >
              "Every word holds meaning.
              <br />
              <span className="text-navy/55 font-normal">Every gift should tell a story."</span>
            </motion.blockquote>

            <motion.p
              variants={fadeUp}
              custom={0.2}
              className="text-[15px] text-foreground/50 leading-loose mb-10 font-light max-w-xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              At InkTouched, we believe in the power of handwritten words. Each piece is carefully
              crafted to capture your emotions and create lasting memories. We don't mass-produce —
              we create with intention, one piece at a time.
            </motion.p>

            <motion.div variants={fadeUp} custom={0.3}>
              <Link
                to="/about"
                className="inline-flex items-center gap-3 text-[13px] font-medium text-navy hover:gap-4 transition-all duration-300 tracking-wide group"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <span className="border-b border-navy/30 group-hover:border-navy transition-colors duration-300 pb-0.5">
                  Discover Our Story
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Category Grid ── */}
      <section className="py-20 md:py-32 px-4 dot-pattern">
        <div className="container mx-auto">
          {/* Editorial Left-Aligned Heading */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mb-14 max-w-5xl mx-auto"
          >
            <motion.p variants={fadeUp} className="section-label mb-4">
              Collections
            </motion.p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <motion.h2
                variants={fadeUp}
                custom={0.1}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy"
                style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.035em", lineHeight: 1.08 }}
              >
                Curated for
                <br />
                <em className="italic font-semibold text-navy/50">Every Occasion</em>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                custom={0.2}
                className="text-sm text-foreground/45 max-w-xs font-light leading-relaxed hidden md:block"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
              >
                Each collection thoughtfully designed to help you express what words alone cannot
              </motion.p>
            </div>
          </motion.div>

          {/* Asymmetric Grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-3 max-w-5xl mx-auto"
          >
            {categories.map((cat, i) => (
              <motion.div key={cat.title} variants={scaleIn} custom={i * 0.08}>
                <Link
                  to={cat.path}
                  className={`gallery-card group relative overflow-hidden block ${cat.className} ${i === 0 ? "aspect-[4/3] md:aspect-auto md:min-h-[420px]" : "aspect-[4/3]"
                    }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-800 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.07]"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent transition-all duration-500 group-hover:from-navy/92" />

                  {/* Text content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-1 group-hover:translate-y-0 transition-transform duration-400">
                    <p
                      className="text-[9px] text-silver/65 tracking-[0.28em] uppercase mb-2"
                      style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                    >
                      {cat.subtext}
                    </p>
                    <div className="flex items-end justify-between">
                      <h3
                        className={`font-bold text-white tracking-tight ${i === 0 ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
                          }`}
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {cat.title}
                      </h3>
                      <div className="flex items-center justify-center w-8 h-8 border border-white/25 transition-all duration-300 group-hover:bg-white group-hover:border-white shrink-0 ml-3">
                        <ArrowRight className="h-3.5 w-3.5 text-white transition-all duration-300 group-hover:text-navy group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Left silver accent line (from gallery-card::before) */}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-center mt-10"
          >
            <Link
              to="/shop"
              className="btn-shimmer inline-flex items-center gap-2 px-8 py-3.5 border border-navy/22 text-navy text-[13px] font-medium tracking-widest uppercase hover:bg-navy hover:text-white hover:border-navy transition-all duration-350 overflow-hidden"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              View All Collections
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-20 md:py-28 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="section-label mb-4">
              Featured
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={0.1}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.035em" }}
            >
              Most Loved <em className="italic font-medium text-navy/55">Pieces</em>
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {featuredProducts.map((product) => (
              <motion.div key={product.slug} variants={fadeUp}>
                <ProductCard {...product} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Process Section — 3-Column Editorial ── */}
      <section className="py-24 md:py-36 px-4 relative overflow-hidden" style={{ backgroundColor: "hsl(0 0% 98%)" }}>
        {/* Background workspace image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.04]"
          style={{ backgroundImage: `url(${aboutWorkspace})` }}
        />

        <div className="container mx-auto max-w-5xl relative z-10">
          {/* Heading */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p variants={fadeUp} className="section-label mb-4">
              The Process
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={0.1}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.035em" }}
            >
              From concept{" "}
              <em className="italic font-medium text-navy/45">to keepsake.</em>
            </motion.h2>
          </motion.div>

          {/* 3-Column Process Cards */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-px bg-silver/40"
          >
            {process.map((step, i) => (
              <motion.div
                key={step.step}
                variants={fadeUp}
                custom={i * 0.1}
                className="group relative bg-white hover:bg-navy transition-colors duration-500 p-8 md:p-10 overflow-hidden"
              >
                {/* Giant background step number */}
                <div
                  className="absolute -top-4 -right-2 text-[9rem] font-bold leading-none select-none transition-all duration-500 group-hover:opacity-5"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: "hsl(220 85% 14% / 0.055)",
                  }}
                >
                  {step.step}
                </div>

                {/* Step number label */}
                <p
                  className="text-[9px] font-semibold tracking-[0.3em] uppercase mb-5 transition-colors duration-500 text-navy/40 group-hover:text-white/40"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Step {step.step}
                </p>

                {/* Icon */}
                <div className="w-10 h-10 border border-navy/15 flex items-center justify-center mb-5 transition-all duration-500 group-hover:border-white/25 group-hover:bg-white/8">
                  <step.icon className="h-4 w-4 text-navy/55 group-hover:text-white/70 transition-colors duration-500" />
                </div>

                {/* Connector line (hidden on last) */}
                {i < process.length - 1 && (
                  <div className="absolute top-1/2 -right-px w-px h-16 -translate-y-1/2 bg-silver/60 hidden md:block" />
                )}

                <h3
                  className="text-2xl font-bold text-navy mb-3 tracking-tight transition-colors duration-500 group-hover:text-white relative z-10"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm text-foreground/48 leading-relaxed font-light transition-colors duration-500 group-hover:text-white/60 relative z-10"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                >
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Workspace Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-16 relative aspect-[16/5] overflow-hidden"
          >
            <img
              src={aboutWorkspace}
              alt="InkTouched workspace — artisan at work"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/30 to-transparent" />
            <div className="absolute inset-0 border border-silver/30" />
            <div className="absolute bottom-6 left-8 text-white">
              <p className="text-xs tracking-[0.25em] uppercase text-white/55" style={{ fontFamily: "'Inter', sans-serif" }}>
                Our Studio
              </p>
              <p className="text-lg font-semibold mt-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                Where every piece begins
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 md:py-28 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="section-label mb-4">
              Testimonials
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={0.1}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.035em" }}
            >
              Stories from{" "}
              <em className="italic font-medium text-navy/45">Our Community</em>
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i * 0.12}
                className="group relative bg-white border border-silver/40 p-8 md:p-10 shadow-soft hover:shadow-medium transition-all duration-500 overflow-hidden hover:-translate-y-1"
              >
                {/* Large floating quote */}
                <div
                  className="absolute -top-3 -left-1 text-[7rem] font-bold leading-none select-none transition-all duration-500 group-hover:opacity-8"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: "hsl(220 85% 14% / 0.06)",
                  }}
                >
                  "
                </div>

                <p
                  className="text-base md:text-lg text-foreground/65 leading-loose italic mb-8 font-light relative z-10"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                >
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-10 h-10 bg-navy flex items-center justify-center shrink-0">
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
                      className="text-xs text-foreground/38 mt-0.5"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {t.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="relative py-28 md:py-40 px-4 bg-navy overflow-hidden">
        {/* Diagonal line texture */}
        <div className="absolute inset-0 line-pattern opacity-100" />

        {/* Subtle dot overlay */}
        <div
          className="absolute inset-0 opacity-8"
          style={{
            backgroundImage: "radial-gradient(rgba(210,218,230,0.5) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Decorative glow orb */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, hsl(220 60% 26% / 0.4), transparent 70%)",
          }}
        />

        <div className="relative z-10 container mx-auto text-center max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-[10px] tracking-[0.35em] uppercase mb-6 text-silver/45"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Begin Your Journey
            </motion.p>

            <motion.h2
              variants={fadeUp}
              custom={0.1}
              className="text-4xl md:text-5xl lg:text-[3.75rem] xl:text-7xl font-bold text-white mb-8 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.04em" }}
            >
              Ready to Create
              <br />
              <em
                className="font-medium"
                style={{
                  fontStyle: "italic",
                  background: "linear-gradient(105deg, rgba(255,255,255,0.65), rgba(210,218,232,1), rgba(255,255,255,0.65))",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "shimmerMove 3.5s linear infinite",
                }}
              >
                Something Special?
              </em>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              custom={0.2}
              className="text-sm md:text-base text-white/42 mb-12 leading-loose font-light"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              Let us bring your words to life with artisan craftsmanship and heartfelt attention to every detail.
            </motion.p>

            <motion.div variants={fadeUp} custom={0.3} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/custom-orders"
                className="btn-shimmer px-8 py-4 bg-white text-navy text-[13px] font-semibold tracking-widest uppercase hover:bg-silver-light transition-all duration-300 shadow-premium overflow-hidden"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Start Your Custom Order
              </Link>
              <Link
                to="/shop"
                className="px-8 py-4 border border-white/20 text-white/70 text-[13px] font-medium tracking-widest uppercase hover:bg-white/10 hover:text-white transition-all duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Browse Collections
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
