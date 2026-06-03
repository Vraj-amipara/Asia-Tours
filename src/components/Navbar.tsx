import { Globe, ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(
    null,
  );
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 w-full flex justify-between items-center pointer-events-auto z-[100] transition-all duration-300 ${
          isScrolled
            ? "px-4 py-3 md:px-8 md:py-4 lg:px-12 bg-black/40 backdrop-blur-lg"
            : "p-4 md:p-8 lg:p-12 bg-transparent"
        }`}
      >
        <Link
          to="/"
          className="flex items-center gap-2 text-kimono-white interactive group cursor-pointer border border-white/20 px-3 lg:px-4 py-1.5 lg:py-2 rounded-full backdrop-blur-sm bg-white/5"
        >
          <Globe className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
          <span className="font-sans text-[10px] lg:text-[12px] uppercase tracking-[0.2em] pt-0.5">
            Asia Tours
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-kimono-white/80">
          <div className="relative group/dropdown">
            <button className="flex items-center gap-1 font-sans text-[12px] uppercase tracking-[0.2em] relative group py-2 hover:text-kimono-white transition-colors cursor-pointer">
              Destinations{" "}
              <ChevronDown className="w-3 h-3 transition-transform group-hover/dropdown:rotate-180" />
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-lime-accent group-hover:w-full transition-all duration-300 ease-out" />
            </button>
            <div className="absolute top-full left-0 mt-4 w-48 bg-[#111] backdrop-blur-md border border-white/10 rounded-md py-2 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-300 transform origin-top translate-y-2 group-hover/dropdown:translate-y-0 z-[100]">
              {[
                { name: "Japan", slug: "japan" },
                { name: "South Korea", slug: "south-korea" }
              ].map((country) => (
                <Link
                  key={country.name}
                  to={`/destination/${country.slug}`}
                  className="block px-6 py-3 text-[11px] uppercase font-sans tracking-[0.2em] text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {country.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="relative group/pkgdropdown">
            <button className="flex items-center gap-1 font-sans text-[12px] uppercase tracking-[0.2em] relative group py-2 hover:text-kimono-white transition-colors cursor-pointer">
              Packages{" "}
              <ChevronDown className="w-3 h-3 transition-transform group-hover/pkgdropdown:rotate-180" />
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-lime-accent group-hover:w-full transition-all duration-300 ease-out" />
            </button>
            <div className="absolute top-full left-0 mt-4 w-48 bg-[#111] backdrop-blur-md border border-white/10 rounded-md py-2 opacity-0 invisible group-hover/pkgdropdown:opacity-100 group-hover/pkgdropdown:visible transition-all duration-300 transform origin-top translate-y-2 group-hover/pkgdropdown:translate-y-0 z-[100]">
              {["Customized"].map(
                (pkg) =>
                  pkg === "Customized" ? (
                    <Link
                      key={pkg}
                      to="/customized"
                      className="block px-6 py-3 text-[11px] uppercase font-sans tracking-[0.2em] text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      {pkg}
                    </Link>
                  ) : (
                    <a
                      key={pkg}
                      href="/"
                      className="block px-6 py-3 text-[11px] uppercase font-sans tracking-[0.2em] text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      {pkg}
                    </a>
                  ),
              )}
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden lg:block px-5 py-1.5 md:px-8 md:py-2 rounded-full border border-kimono-white/30 text-kimono-white font-sans text-xs md:text-sm tracking-wide hover:bg-kimono-white hover:text-mist-black transition-colors duration-300 interactive backdrop-blur-sm">
            Book
          </button>
          <button
            className="lg:hidden text-white/80 hover:text-white p-2 pointer-events-auto"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-[#050505] z-[100] pointer-events-auto flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <Link
                to="/"
                className="flex items-center gap-2 text-kimono-white border border-white/20 px-3 py-1.5 rounded-full bg-white/5"
              >
                <Globe className="w-4 h-4 opacity-70" />
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] pt-0.5">
                  Asia Tours
                </span>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white/80 hover:text-white p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-6 text-center mt-8 md:mt-16 md:max-w-md md:mx-auto w-full">
              {/* Destinations Dropdown */}
              <div className="flex flex-col items-center">
                <button
                  onClick={() =>
                    setExpandedMobileMenu(
                      expandedMobileMenu === "destinations"
                        ? null
                        : "destinations",
                    )
                  }
                  className="flex items-center justify-center gap-2 font-sans text-lg md:text-xl uppercase tracking-[0.2em] text-white w-full py-2"
                >
                  Destinations{" "}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${expandedMobileMenu === "destinations" ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {expandedMobileMenu === "destinations" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="flex flex-col gap-4 overflow-hidden mt-4"
                    >
                      {[
                        { name: "Japan", slug: "japan" },
                        { name: "South Korea", slug: "south-korea" }
                      ].map((country) => (
                        <Link
                          key={country.name}
                          to={`/destination/${country.slug}`}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="font-sans text-sm md:text-base uppercase tracking-[0.2em] text-white/60 hover:text-white"
                        >
                          {country.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Packages Dropdown */}
              <div className="flex flex-col items-center">
                <button
                  onClick={() =>
                    setExpandedMobileMenu(
                      expandedMobileMenu === "packages" ? null : "packages",
                    )
                  }
                  className="flex items-center justify-center gap-2 font-sans text-lg md:text-xl uppercase tracking-[0.2em] text-white w-full py-2"
                >
                  Packages{" "}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${expandedMobileMenu === "packages" ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {expandedMobileMenu === "packages" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="flex flex-col gap-4 overflow-hidden mt-4"
                    >
                      {[
                        "Customized",
                      ].map((pkg) =>
                        pkg === "Customized" ? (
                          <Link
                            key={pkg}
                            to="/customized"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="font-sans text-sm md:text-base uppercase tracking-[0.2em] text-white/60 hover:text-white"
                          >
                            {pkg}
                          </Link>
                        ) : (
                          <a
                            key={pkg}
                            href="/"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="font-sans text-sm md:text-base uppercase tracking-[0.2em] text-white/60 hover:text-white"
                          >
                            {pkg}
                          </a>
                        ),
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button className="mt-8 px-8 py-3 rounded-full bg-white text-black font-sans text-sm uppercase tracking-[0.2em] font-bold w-full mx-auto max-w-[300px]">
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
