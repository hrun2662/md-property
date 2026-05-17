import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { cn } from "@/src/lib/utils";
import { Menu, X, Home, Search, Info, Users, BookOpen, Contact, LogIn, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { auth } from "@/src/lib/firebase";

const navLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Properti", href: "/properties", icon: Search },
  { name: "Tentang Kami", href: "/about", icon: Info },
  { name: "Agen", href: "/agents", icon: Users },
  { name: "Blog", href: "/blog", icon: BookOpen },
  { name: "Kontak", href: "/contact", icon: Contact },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const [user, setUser] = useState(auth.currentUser);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => setUser(u));
    return () => unsubscribe();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center transform rotate-3">
            <span className="text-gold font-serif font-bold text-xl">MD</span>
          </div>
          <span className="text-2xl font-serif font-bold tracking-tight text-navy">
            Property
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-gold uppercase tracking-widest",
                location.pathname === link.href ? "text-gold" : "text-navy/70"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          {user ? (
            <Link to="/dashboard" className="flex items-center gap-2 text-navy hover:text-gold transition-colors">
              <User className="w-5 h-5" />
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-navy hover:text-gold transition-colors uppercase tracking-widest">
                Login
              </Link>
              <Link
                to="/register"
                className="px-6 py-2 bg-navy text-white text-sm font-medium rounded-full hover:bg-navy/90 transition-all premium-shadow uppercase tracking-widest"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-navy"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl lg:hidden border-t"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="flex items-center gap-3 text-lg font-medium text-navy/70 hover:text-navy"
                  onClick={() => setIsOpen(false)}
                >
                  <link.icon className="w-5 h-5" />
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-gray-100 my-2" />
              <Link
                to="/login"
                className="flex items-center gap-3 text-lg font-medium text-navy"
                onClick={() => setIsOpen(false)}
              >
                <LogIn className="w-5 h-5" />
                Login
              </Link>
              <Link
                to="/register"
                className="w-full py-3 bg-navy text-white rounded-xl text-center font-bold"
                onClick={() => setIsOpen(false)}
              >
                Daftar Sekarang
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
