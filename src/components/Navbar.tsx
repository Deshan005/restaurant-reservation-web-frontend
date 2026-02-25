import { useEffect, useState } from "react";
import { restaurant } from "../data/restaurant";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 transition-all duration-300 ${
          scrolled || menuOpen ? "bg-black" : "bg-transparent"
        } ${menuOpen ? "z-30" : "z-50"}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <div className="text-xl font-bold tracking-wide text-white">
            {restaurant.name}
          </div>

          <div className="hidden md:flex items-center space-x-8 font-medium text-gray-200">
            <a href="#about" className="hover:text-rose-400 transition">
              About
            </a>
            <a href="#menu" className="hover:text-rose-400 transition">
              Menu
            </a>
            <a href="#location" className="hover:text-rose-400 transition">
              Location
            </a>
            <a href="#reservation" className="hover:text-rose-400 transition">
              Reserve
            </a>
          </div>

          {!menuOpen && (
            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="md:hidden flex flex-col space-y-1"
            >
              <span className="w-6 h-0.5 bg-white"></span>
              <span className="w-6 h-0.5 bg-white"></span>
              <span className="w-6 h-0.5 bg-white"></span>
            </button>
          )}
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-black flex flex-col">
          
          <div className="flex items-center justify-between px-6 py-4">
            <span className="text-white text-lg font-semibold">
              {restaurant.name}
            </span>

            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="text-white text-3xl leading-none"
            >
              ×
            </button>
          </div>

          <div className="flex flex-col items-center justify-center flex-1 space-y-10">
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="text-white text-xl hover:text-rose-400 transition"
            >
              About
            </a>
            <a
              href="#menu"
              onClick={() => setMenuOpen(false)}
              className="text-white text-xl hover:text-rose-400 transition"
            >
              Menu
            </a>
            <a
              href="#location"
              onClick={() => setMenuOpen(false)}
              className="text-white text-xl hover:text-rose-400 transition"
            >
              Location
            </a>
            <a
              href="#reservation"
              onClick={() => setMenuOpen(false)}
              className="text-white text-xl hover:text-rose-400 transition"
            >
              Reserve
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;