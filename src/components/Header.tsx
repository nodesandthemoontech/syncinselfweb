import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Our Story", href: "/#our-story" },
    { label: "Featured", href: "/#featured" },
    { label: "Blogs & Articles", href: "/blogs" },
    { label: "Our Programmes", href: "/#programmes" },
    { label: "Contact Me", href: "/#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm border-b border-border/50"
          : "bg-transparent border-b border-border/20"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            className="flex flex-col group transition-opacity hover:opacity-80"
          >
            <span className="font-heading text-xl md:text-2xl font-semibold text-foreground">
              SyncInSelf
            </span>
            <span className="font-body text-xs md:text-sm text-muted-foreground -mt-0.5">
              by NodesAndTheMoon
            </span>
          </Link>

          {/* Right: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="font-heading text-sm font-medium text-foreground/80 hover:text-foreground transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Mobile: Hamburger Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:w-80 bg-background/95 backdrop-blur-sm border-l border-border/50"
            >
              <div className="flex flex-col h-full px-6">
                {/* Mobile Brand */}
                <div className="pb-8 pt-4 border-b border-border/30">
                  <Link
                    to="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex flex-col group"
                  >
                    <span className="font-heading text-2xl font-semibold text-foreground">
                      SyncInSelf
                    </span>
                    <span className="font-body text-sm text-muted-foreground -mt-0.5">
                      by NodesAndTheMoon
                    </span>
                  </Link>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex flex-col gap-6 py-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="font-heading text-lg font-medium text-foreground/80 hover:text-foreground transition-colors duration-200 py-2 border-b border-border/20"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
