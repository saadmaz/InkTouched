import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import productFrame from "@/assets/product-frame.jpg";
import productTote from "@/assets/product-tote.jpg";
import productBookmark from "@/assets/product-bookmark.jpg";
import productLettering from "@/assets/product-lettering.jpg";
import aboutWorkspace from "@/assets/about-workspace.jpg";
import { Link } from "react-router-dom";

const galleryItems = [
  { image: productFrame, title: "Love Quote Frame", category: "Framed Quotes" },
  { image: productTote, title: "Motivational Tote", category: "Tote Bags" },
  { image: productBookmark, title: "Literary Bookmarks", category: "Bookmarks" },
  { image: productLettering, title: "Custom Name Art", category: "Lettering" },
  { image: aboutWorkspace, title: "Workspace Setup", category: "Behind the Scenes" },
  { image: productFrame, title: "Inspirational Quote", category: "Framed Quotes" },
  { image: productTote, title: "Poetry Tote Bag", category: "Tote Bags" },
  { image: productLettering, title: "Wedding Calligraphy", category: "Lettering" },
];

const Gallery = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 px-4 text-center">
        <div className="container mx-auto animate-fade-in">
          <p className="section-label mb-4">Portfolio</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-navy mb-4 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
          >
            Gallery
          </h1>
          <p
            className="text-base text-foreground/50 max-w-xl mx-auto font-light"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Browse through our collection of handcrafted pieces and customer favourites
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-6 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden shadow-soft hover:shadow-hover transition-all duration-500 aspect-square animate-scale-in"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-5">
                  <p
                    className="text-[10px] text-silver/70 tracking-[0.2em] uppercase mb-1 font-medium"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.category}
                  </p>
                  <h3
                    className="text-lg font-bold text-white"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-20 px-4 bg-navy-muted/40">
        <div className="container mx-auto max-w-2xl text-center">
          <h2
            className="text-4xl font-bold text-navy mb-4 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
          >
            Follow Our Journey
          </h2>
          <p
            className="text-sm text-foreground/50 mb-8 font-light"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            See more of our daily creations and behind-the-scenes moments on Instagram
          </p>
          <a
            href="https://instagram.com/inktouched_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-navy text-white text-sm font-medium tracking-wide hover:bg-navy-light transition-all duration-300"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            @inktouched_
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
