import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Calendar, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = location.pathname === "/";

  const navLinks = [
    { href: "/events", label: "Events" },
    { href: "/student/login", label: "Student Login" },
    { href: "/admin/login", label: "Admin Login" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className={`sticky top-0 z-50 ${isHome ? "bg-transparent absolute w-full" : "bg-card/95 backdrop-blur-xl border-b border-border"}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className={`font-bold text-xl ${isHome ? "text-primary-foreground" : "text-foreground"}`}>
                CampusEvents
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isHome ? "text-primary-foreground/80 hover:text-primary-foreground" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild variant={isHome ? "outline" : "default"} size="sm" className={isHome ? "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" : ""}>
                <Link to="/events">Explore Events</Link>
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X className={`w-6 h-6 ${isHome ? "text-primary-foreground" : "text-foreground"}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isHome ? "text-primary-foreground" : "text-foreground"}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-card border-b border-border animate-slide-up">
            <nav className="container mx-auto px-4 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild className="w-full">
                <Link to="/events">Explore Events</Link>
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl text-foreground">
                  CampusEvents
                </span>
              </Link>
              <p className="text-muted-foreground text-sm max-w-md">
                Your centralized platform for discovering, registering, and managing campus events. 
                Making event participation seamless for students and administrators alike.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/events" className="text-sm text-muted-foreground hover:text-primary">
                    Browse Events
                  </Link>
                </li>
                <li>
                  <Link to="/student/login" className="text-sm text-muted-foreground hover:text-primary">
                    Student Portal
                  </Link>
                </li>
                <li>
                  <Link to="/admin/login" className="text-sm text-muted-foreground hover:text-primary">
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2026 CampusEvents. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default Layout;