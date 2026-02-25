import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import logoSvg from "@/assets/logo.svg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Custom Orders", path: "/custom-orders" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Main Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-soft border-b border-silver/40"
          : "bg-white/70 backdrop-blur-md"
          }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18 md:h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center group shrink-0">
              <img
                src={logoSvg}
                alt="InkTouched"
                className="h-12 md:h-14 w-auto transition-opacity duration-300 group-hover:opacity-80"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 xl:gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-sm font-medium tracking-wide transition-colors duration-300 py-1 group ${isActive(link.path)
                    ? "text-navy"
                    : "text-foreground/60 hover:text-navy"
                    }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-navy transition-all duration-300 ${isActive(link.path) ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  />
                </Link>
              ))}

              <button
                className="p-2 rounded-full hover:bg-navy-muted transition-colors duration-300 text-navy/70 hover:text-navy"
                aria-label="Shopping bag"
              >
                <ShoppingBag className="h-[18px] w-[18px]" />
              </button>

              <Link
                to="/custom-orders"
                className="btn-navy ml-2 px-5 py-2.5 bg-navy text-white text-sm font-medium rounded-sm tracking-wide transition-all duration-300 hover:bg-navy-light hover:shadow-navy"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Order Custom Gift
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                className="p-2 rounded-full hover:bg-navy-muted text-navy/70 hover:text-navy transition-colors duration-300"
                aria-label="Cart"
              >
                <ShoppingBag className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full hover:bg-navy-muted text-navy transition-colors duration-300"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-Out Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy/40 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Slide-Out Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-[300px] bg-white shadow-premium lg:hidden transform transition-transform duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-silver/50">
          <img
            src={logoSvg}
            alt="InkTouched"
            className="h-10 w-auto"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-full hover:bg-navy-muted text-navy transition-colors duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Links */}
        <nav className="flex flex-col px-6 py-8 gap-1">
          {navLinks.map((link, i) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center py-3 px-2 text-base font-medium border-b border-silver/30 transition-colors duration-200 ${isActive(link.path)
                ? "text-navy border-navy/20"
                : "text-foreground/60 hover:text-navy"
                }`}
              style={{
                fontFamily: "'Inter', sans-serif",
                animationDelay: `${i * 50}ms`,
              }}
            >
              {link.name}
            </Link>
          ))}

          <div className="mt-6">
            <Link
              to="/custom-orders"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-6 py-3.5 bg-navy text-white text-sm font-medium rounded-sm tracking-wide hover:bg-navy-light transition-colors duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Order Custom Gift
            </Link>
          </div>
        </nav>

        {/* Drawer Footer */}
        <div className="absolute bottom-8 left-6 right-6">
          <p className="text-xs text-foreground/40 tracking-wider uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
            Made with love in Sri Lanka
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
