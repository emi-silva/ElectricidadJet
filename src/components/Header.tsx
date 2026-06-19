"use client";

import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Inicio", href: "#" },
  { label: "Marcas", href: "#marcas" },

  { label: "Productos", href: "#productos" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Electricidad Jet"
              width={200}
              height={70}
              className="h-14 w-auto object-contain"
              priority
            />
          </a>

          <nav className="hidden lg:flex items-center gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-5 py-2.5 rounded-2xl text-sm font-semibold text-white bg-primary hover:bg-[#0F172B] hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className="lg:hidden p-2 text-secondary"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {menuOpen && (
          <nav className="lg:hidden pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block w-full px-5 py-2.5 rounded-2xl text-sm font-semibold text-white bg-primary hover:bg-[#0F172B] hover:text-primary transition-colors text-center"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
