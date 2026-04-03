"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { navLinks } from "@/data/navigation";

// Navbar sombre et dorée — fixe, transparent puis opaque au scroll
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-[32px] z-50 transition-all duration-300 ${
        scrolled ? "bg-noir/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-display text-xl sm:text-2xl font-bold text-or hover:text-or-light transition-colors tracking-wide">
          Le Comptoir du Barbier
        </Link>

        {/* Liens desktop */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm text-gris-light hover:text-or transition-colors uppercase tracking-wider"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reserver"
            className="px-5 py-2 border border-or text-or text-sm font-body uppercase tracking-wider hover:bg-or hover:text-noir transition-all duration-300"
          >
            Réserver
          </Link>
        </div>

        {/* Hamburger mobile */}
        <div className="flex items-center gap-4 lg:hidden">
          <Link
            href="/reserver"
            className="px-4 py-2 border border-or text-or text-xs font-body uppercase tracking-wider hover:bg-or hover:text-noir transition-all"
          >
            Réserver
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-blanc p-1"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="lg:hidden bg-noir/95 backdrop-blur-md border-t border-or/20 px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 font-body text-sm text-gris-light hover:text-or transition-colors uppercase tracking-wider border-b border-blanc/5 last:border-0"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
