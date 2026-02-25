import { Instagram, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logoSvg from "@/assets/logo.svg";

const Footer = () => {
  return (
    <footer className="bg-navy text-white">
      {/* Animated shimmer top accent */}
      <div className="h-px overflow-hidden relative">
        <div
          className="absolute inset-0 animate-shimmer"
          style={{
            background: "linear-gradient(to right, transparent 0%, hsl(210 16% 75%) 30%, hsl(0 0% 100%) 50%, hsl(210 16% 75%) 70%, transparent 100%)",
            backgroundSize: "200% 100%",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">

          {/* Brand */}
          <div className="space-y-5 lg:col-span-2">
            <div>
              <img
                src={logoSvg}
                alt="InkTouched"
                className="h-20 w-auto"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </div>
            <p
              className="text-sm text-white/48 leading-loose max-w-sm font-light"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              Handcrafted gifts that speak from the heart. Each piece is thoughtfully created to capture your emotions and create lasting memories.
            </p>
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-silver/30" />
              <span
                className="text-[10px] text-white/30 tracking-[0.3em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Sri Lanka
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h4
              className="text-[10px] font-semibold tracking-[0.25em] uppercase text-white/35"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Explore
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { to: "/shop", label: "Shop Collections" },
                { to: "/custom-orders", label: "Custom Orders" },
                { to: "/gallery", label: "Gallery" },
                { to: "/about", label: "Our Story" },
                { to: "/contact", label: "Get in Touch" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm text-white/42 hover:text-white transition-colors duration-300 font-light group inline-flex items-center gap-2"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                >
                  <span className="w-0 group-hover:w-3 h-px bg-silver/50 transition-all duration-300" />
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-5">
            <h4
              className="text-[10px] font-semibold tracking-[0.25em] uppercase text-white/35"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Connect
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href="https://instagram.com/inktouched_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/42 hover:text-white transition-colors duration-300 group"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <div className="p-2 border border-white/8 group-hover:border-silver/35 group-hover:bg-white/5 transition-all duration-300">
                  <Instagram className="h-3.5 w-3.5" />
                </div>
                @inktouched_
              </a>
              <a
                href="mailto:hello@inktouched.com"
                className="flex items-center gap-3 text-sm text-white/42 hover:text-white transition-colors duration-300 group"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <div className="p-2 border border-white/8 group-hover:border-silver/35 group-hover:bg-white/5 transition-all duration-300">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                hello@inktouched.com
              </a>
              <a
                href="https://wa.me/94767332238"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/42 hover:text-white transition-colors duration-300 group"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <div className="p-2 border border-white/8 group-hover:border-silver/35 group-hover:bg-white/5 transition-all duration-300">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/8 mt-14 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-white/25" style={{ fontFamily: "'Inter', sans-serif" }}>
              © {new Date().getFullYear()} InkTouched. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/privacy"
                className="text-xs text-white/25 hover:text-white/55 transition-colors duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Privacy
              </Link>
              <Link
                to="/terms"
                className="text-xs text-white/25 hover:text-white/55 transition-colors duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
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
