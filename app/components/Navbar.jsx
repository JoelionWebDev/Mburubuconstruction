"use client";
import { useState, useEffect } from "react";
import { FaYoutube } from "react-icons/fa";
import { MdLightMode, MdDarkMode } from "react-icons/md";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-slate-900/95 backdrop-blur-lg shadow-2xl py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="/" className="flex-shrink-0 group">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Mburubu Construction"
                width={40}
                height={40}
                className="w-10 h-10 rounded-lg object-cover transition-transform duration-300 group-hover:scale-110"
                priority
              />
              <div className="hidden sm:block">
                <div className="text-lg font-bold text-white leading-tight">
                  MBURUBU
                </div>
                <div className="text-[10px] text-amber-400 tracking-[0.2em] font-medium uppercase">
                  Construction
                </div>
              </div>
            </div>
          </a>

          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-gray-300 hover:text-amber-400 px-4 py-2 text-sm font-medium transition-all duration-300 group"
              >
                {link.name}
                <span className="absolute inset-x-4 bottom-0 h-0.5 bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center rounded-full" />
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-3">
            <a
              href="https://www.youtube.com/@mburubuconstruction"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-red-500 transition-all duration-300 hover:scale-125 p-2"
            >
              <FaYoutube className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full text-gray-400 hover:text-amber-400 hover:bg-white/10 transition-all duration-300"
            >
              {isDarkMode ? <MdLightMode className="w-4 h-4" /> : <MdDarkMode className="w-4 h-4" />}
            </button>
            <a
              href="/contact"
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold py-2.5 px-5 rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/25 active:scale-95 flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              Get a Quote
            </a>
          </div>

          <div className="lg:hidden flex items-center space-x-3">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full text-gray-300 hover:text-amber-400 transition-all duration-300"
            >
              {isDarkMode ? <MdLightMode className="w-5 h-5" /> : <MdDarkMode className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2 hover:text-amber-400 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`lg:hidden transition-all duration-400 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-4 mt-2 mb-4 bg-slate-800/95 backdrop-blur-lg rounded-2xl border border-slate-700/50 px-4 py-6 space-y-2 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-gray-300 hover:text-amber-400 hover:bg-slate-700/50 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300"
            >
              {link.name}
            </a>
          ))}
          <hr className="border-slate-700/50 my-4" />
          <div className="flex items-center justify-between px-4">
            <a
              href="https://www.youtube.com/@mburubuconstruction"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <FaYoutube className="w-5 h-5" />
            </a>
          </div>
          <a
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-center bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold py-3 px-6 rounded-full text-sm transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25 mt-2"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;