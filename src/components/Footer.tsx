import { Instagram, Mail, Phone, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-cream/30 border-t border-border/50 mt-30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
          {/* Brand Story */}
          <div className="space-y-5 lg:col-span-2">
            <h3 className="font-script text-4xl md:text-5xl text-primary">InkTouched</h3>
            <p className="font-body text-base text-muted-foreground leading-relaxed max-w-md">
              Handcrafted stories, personalized with love. Each piece is thoughtfully created to capture your emotions and create lasting memories.
            </p>
            <div className="flex items-center gap-2 text-clay">
              <Heart className="h-4 w-4 fill-current" />
              <span className="font-sans text-sm">Made with love in Sri Lanka</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h4 className="font-serif text-lg font-semibold text-primary tracking-tight">Explore</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/shop" className="font-sans text-sm text-muted-foreground hover:text-clay transition-colors duration-300">
                Shop Collections
              </Link>
              <Link to="/custom-orders" className="font-sans text-sm text-muted-foreground hover:text-clay transition-colors duration-300">
                Custom Orders
              </Link>
              <Link to="/gallery" className="font-sans text-sm text-muted-foreground hover:text-clay transition-colors duration-300">
                Gallery
              </Link>
              <Link to="/about" className="font-sans text-sm text-muted-foreground hover:text-clay transition-colors duration-300">
                Our Story
              </Link>
              <Link to="/contact" className="font-sans text-sm text-muted-foreground hover:text-clay transition-colors duration-300">
                Get in Touch
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-5">
            <h4 className="font-serif text-lg font-semibold text-primary tracking-tight">Connect</h4>
            <div className="flex flex-col gap-4">
              <a
                href="https://instagram.com/inktouched_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-sans text-sm text-muted-foreground hover:text-clay transition-all duration-300 group"
              >
                <div className="p-2 bg-background rounded-full group-hover:bg-clay/10 transition-colors duration-300">
                  <Instagram className="h-4 w-4" />
                </div>
                @inktouched_
              </a>
              <a
                href="mailto:hello@inktouched.com"
                className="flex items-center gap-3 font-sans text-sm text-muted-foreground hover:text-clay transition-all duration-300 group"
              >
                <div className="p-2 bg-background rounded-full group-hover:bg-clay/10 transition-colors duration-300">
                  <Mail className="h-4 w-4" />
                </div>
                hello@inktouched.com
              </a>
              <a
                href="https://wa.me/94767332238"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-sans text-sm text-muted-foreground hover:text-clay transition-all duration-300 group"
              >
                <div className="p-2 bg-background rounded-full group-hover:bg-clay/10 transition-colors duration-300">
                  <Phone className="h-4 w-4" />
                </div>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-sans text-sm text-muted-foreground">
              © {new Date().getFullYear()} InkTouched. Crafted with care.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="font-sans text-xs text-muted-foreground hover:text-clay transition-colors duration-300">
                Privacy
              </Link>
              <Link to="/terms" className="font-sans text-xs text-muted-foreground hover:text-clay transition-colors duration-300">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

