import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import logoSvg from "@/assets/logo.svg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const progressRef = useRef<HTMLDivElement>(null);
  const solidNav = scrolled || location.pathname !== "/";

  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    window.scrollTo({ top: 0, left: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const handleNavClick = () => {
    scrollToTop();
    setIsOpen(false);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Custom Orders", path: "/custom-orders" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      // Scroll progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 z-[60] h-[2px] transition-all duration-100"
        style={{
          width: `${scrollProgress}%`,
          background: "linear-gradient(to right, hsl(220 85% 14%), hsl(210 16% 70%), hsl(220 85% 14%))",
        }}
      />

      {/* Main Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${solidNav
            ? "bg-white/92 backdrop-blur-2xl border-b border-silver/25 shadow-soft"
            : "bg-transparent"
          }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex justify-between items-center transition-all duration-500 ${solidNav ? "h-16" : "h-20 md:h-24"
              }`}
          >
            {/* Logo */}
            <Link to="/" onClick={handleNavClick} className="flex items-center group shrink-0">
              <img
                src={logoSvg}
                alt="InkTouched"
                className={`w-auto transition-all duration-500 group-hover:opacity-75 ${solidNav ? "h-10 md:h-11" : "h-12 md:h-14"
                  } ${!solidNav ? "brightness-0 invert" : ""}`}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-7 xl:gap-9">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={handleNavClick}
                  className={`relative text-[13px] font-medium tracking-wide transition-all duration-300 py-1 group ${isActive(link.path)
                      ? solidNav
                        ? "text-navy"
                        : "text-white"
                      : solidNav
                        ? "text-foreground/55 hover:text-navy"
                        : "text-white/65 hover:text-white"
                    }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.name}
                  {/* Animated underline */}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px transition-all duration-350 ${solidNav ? "bg-navy" : "bg-white"
                      } ${isActive(link.path) ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                  {/* Active dot */}
                  {isActive(link.path) && (
                    <span
                      className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full transition-colors duration-300 ${solidNav ? "bg-navy" : "bg-white"
                        }`}
                    />
                  )}
                </Link>
              ))}

              <button
                className={`p-2 rounded-full transition-all duration-300 ${solidNav
                    ? "hover:bg-navy-muted text-navy/60 hover:text-navy"
                    : "hover:bg-white/10 text-white/65 hover:text-white"
                  }`}
                aria-label="Shopping bag"
              >
                <ShoppingBag className="h-[17px] w-[17px]" />
              </button>

              {/* Shimmer CTA Button */}
              <Link
                to="/custom-orders"
                onClick={handleNavClick}
                className={`btn-shimmer relative ml-1 px-5 py-2.5 text-[13px] font-medium tracking-wide transition-all duration-400 overflow-hidden ${solidNav
                    ? "bg-navy text-white hover:bg-navy-light shadow-navy/30 hover:shadow-navy"
                    : "bg-white/12 text-white border border-white/25 hover:bg-white/20 backdrop-blur-sm"
                  }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Order Custom Gift
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                className={`p-2 rounded-full transition-colors duration-300 ${solidNav ? "text-navy/60 hover:bg-navy-muted" : "text-white/70 hover:bg-white/10"
                  }`}
                aria-label="Cart"
              >
                <ShoppingBag className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-full transition-colors duration-300 ${solidNav ? "text-navy hover:bg-navy-muted" : "text-white hover:bg-white/10"
                  }`}
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-[290px] bg-white shadow-premium lg:hidden transform transition-transform duration-450 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-silver/40">
          <img src={logoSvg} alt="InkTouched" className="h-10 w-auto" />
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-full hover:bg-navy-muted text-navy transition-colors duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Links */}
        <nav className="flex flex-col px-4 py-8 gap-0.5">
          {navLinks.map((link, i) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={handleNavClick}
              className={`flex items-center justify-between py-3.5 px-3 text-[15px] font-medium transition-all duration-200 rounded-sm ${isActive(link.path)
                  ? "text-navy bg-navy-muted/70"
                  : "text-foreground/55 hover:text-navy hover:bg-navy-muted/40"
                }`}
              style={{ fontFamily: "'Inter', sans-serif", animationDelay: `${i * 40}ms` }}
            >
              {link.name}
              {isActive(link.path) && (
                <span className="w-1.5 h-1.5 rounded-full bg-navy" />
              )}
            </Link>
          ))}

          <div className="mt-6 px-3">
            <Link
              to="/custom-orders"
              onClick={handleNavClick}
              className="block w-full text-center px-6 py-3.5 bg-navy text-white text-sm font-medium tracking-wide hover:bg-navy-light transition-colors duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Order Custom Gift
            </Link>
          </div>
        </nav>

        <div className="absolute bottom-8 left-6 right-6">
          <p className="text-[10px] text-foreground/35 tracking-[0.25em] uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
            Made with love in Sri Lanka
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
