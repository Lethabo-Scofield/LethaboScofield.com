"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { href: "/blogs/multimodal-embedding", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/connect", label: "Connect" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-[72px] items-center justify-between px-4">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight hover:text-black transition-colors"
          >
            Lethabo (Scofield)
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-nav-link hover:text-black transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6 text-foreground" />
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-background md:hidden">
          <div className="flex items-center justify-between h-[72px] px-4 border-b">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="text-lg font-semibold tracking-tight"
            >
              Lethabo (Scofield)
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <X className="h-6 w-6 text-foreground" />
            </button>
          </div>

          <nav className="flex flex-col items-center space-y-8 mt-12 text-center">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="text-xl font-medium hover:text-black transition-colors"
            >
              Home
            </Link>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-xl font-medium hover:text-black transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
