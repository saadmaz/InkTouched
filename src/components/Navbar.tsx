import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Custom Orders", path: "/custom-orders" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/40 shadow-soft transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <h1 className="font-script text-4xl md:text-5xl text-primary transition-colors duration-300 group-hover:text-clay">
              InkTouched
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans text-sm font-medium tracking-wide transition-all duration-300 relative group ${isActive(link.path) ? "text-primary" : "text-muted-foreground hover:text-primary"
                  }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-clay transition-all duration-300 ${isActive(link.path) ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                />
              </Link>
            ))}

            {/* Shopping bag icon */}
            <button className="p-2 hover:bg-muted/50 rounded-full transition-colors duration-300">
              <ShoppingBag className="h-5 w-5 text-primary" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden hover:bg-muted/50"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-6 animate-fade-in border-t border-border/40 mt-2">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`font-sans text-base font-medium tracking-wide transition-colors duration-300 py-2 ${isActive(link.path) ? "text-primary" : "text-muted-foreground hover:text-primary"
                    }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 border-t border-border/40">
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300">
                  <ShoppingBag className="h-5 w-5" />
                  <span className="font-sans text-sm font-medium">Cart</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

