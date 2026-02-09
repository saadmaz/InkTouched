import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, Heart, Package, Palette, MessageCircle } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroBanner from "@/assets/hero-banner.jpg";
import productFrame from "@/assets/product-frame.jpg";
import productTote from "@/assets/product-tote.jpg";
import productBookmark from "@/assets/product-bookmark.jpg";

const Home = () => {
  const featuredProducts = [
    {
      title: "Framed Quotes",
      image: productFrame,
      price: "From LKR 2,500",
      category: "Wall Art",
      slug: "framed-quotes",
    },
    {
      title: "Custom Tote Bags",
      image: productTote,
      price: "From LKR 1,800",
      category: "Accessories",
      slug: "tote-bags",
    },
    {
      title: "Handmade Bookmarks",
      image: productBookmark,
      price: "From LKR 500",
      category: "Stationery",
      slug: "bookmarks",
    },
  ];

  const testimonials = [
    {
      text: "The attention to detail is extraordinary. Each stroke feels personal and intentional. This isn't just a gift—it's a keepsake.",
      author: "Sarah M.",
      location: "Colombo",
    },
    {
      text: "I ordered a custom quote for my best friend's birthday. The calligraphy was breathtaking. She cried when she opened it.",
      author: "Priya L.",
      location: "Kandy",
    },
  ];

  const process = [
    {
      icon: MessageCircle,
      title: "Share Your Vision",
      description: "Tell us your story, your words, your emotions.",
    },
    {
      icon: Palette,
      title: "We Create",
      description: "Each piece is hand-crafted with care and intention.",
    },
    {
      icon: Package,
      title: "Delivered with Love",
      description: "Beautifully packaged and ready to touch hearts.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBanner})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/50 to-background" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="font-script text-6xl md:text-8xl text-primary mb-6 leading-tight">
            Handcrafted Stories
          </h1>
          <p className="font-serif text-2xl md:text-3xl text-clay mb-4 italic">
            Personalized with Love
          </p>
          <p className="font-body text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Transform your words into beautiful, artisan-crafted gifts. Each piece tells a story, captures an emotion, creates a memory.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/shop">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-medium hover:shadow-hover transition-all duration-300 px-10 py-6 text-base tracking-wide">
                Explore Collections
              </Button>
            </Link>
            <Link to="/custom-orders">
              <Button size="lg" variant="outline" className="border-2 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 px-10 py-6 text-base tracking-wide">
                Create Custom Gift
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-clay/40 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-clay rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-20 md:py-30 px-4 container mx-auto">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <Sparkles className="h-12 w-12 text-clay mx-auto mb-6" />
          <blockquote className="font-serif text-2xl md:text-3xl text-primary leading-relaxed mb-6 italic">
            "Every word holds meaning. Every gift should tell a story."
          </blockquote>
          <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">
            At InkTouched, we believe in the power of handwritten words. Each piece is carefully crafted to capture your emotions and create lasting memories. We don't mass-produce—we create with intention, one piece at a time.
          </p>
          <Link to="/about">
            <Button variant="link" className="text-clay hover:text-clay-dark text-base">
              Discover Our Story →
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 md:py-30 px-4 bg-cream/20">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-6 tracking-tight">
              Curated Collections
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Each collection is thoughtfully designed to help you express what words alone cannot
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto">
            {featuredProducts.map((product, index) => (
              <div key={product.slug} className="animate-scale-in-slow" style={{ animationDelay: `${index * 150}ms` }}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/shop">
              <Button size="lg" variant="outline" className="border-2 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 px-10 py-6 text-base tracking-wide">
                View All Collections
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-30 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-6 tracking-tight">
              How It Works
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Creating your personalized gift is simple, thoughtful, and collaborative
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {process.map((step, index) => (
              <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
                <div className="inline-flex items-center justify-center w-20 h-20 bg-clay/10 rounded-full mb-6">
                  <step.icon className="h-10 w-10 text-clay" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">
                  {step.title}
                </h3>
                <p className="font-body text-base text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-30 px-4 bg-gradient-organic">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <Heart className="h-12 w-12 text-clay mx-auto mb-6 fill-current" />
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-6 tracking-tight">
              Stories from Our Community
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-background border border-border/50 rounded-lg p-8 md:p-10 shadow-soft hover:shadow-medium transition-all duration-500 animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <p className="font-body text-lg text-foreground mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-clay/20 rounded-full flex items-center justify-center">
                    <span className="font-serif text-lg text-clay font-semibold">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-sans text-sm font-semibold text-primary">
                      {testimonial.author}
                    </p>
                    <p className="font-sans text-xs text-muted-foreground">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-30 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-6 tracking-tight">
            Ready to Create Something Special?
          </h2>
          <p className="font-body text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed">
            Let us bring your words to life with artisan calligraphy and heartfelt craftsmanship
          </p>
          <Link to="/custom-orders">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-medium hover:shadow-hover transition-all duration-300 px-12 py-7 text-lg tracking-wide">
              Start Your Custom Order
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;

