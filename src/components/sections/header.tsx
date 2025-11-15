"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
    // Cleanup function to restore scroll on component unmount
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { href: "/#projects", label: "Projects" },
    { href: "/blogs", label: "Blog" },
    { href: "/#about", label: "About" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container flex h-[69px] items-center justify-between">
          <Link
            href="/"
            className="text-logo transition-colors hover:text-black"
          >
            Lethabo (Scofield)
          </Link>

          <div className="flex items-center space-x-6">
            <nav className="hidden items-center space-x-6 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-nav-link transition-colors hover:text-black"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6 text-foreground" />
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-background md:hidden">
          <div className="container flex h-[69px] items-center justify-between">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="text-logo"
            >
              Lethabo (Scofield)
            </Link>
            <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
              <X className="h-6 w-6 text-foreground" />
            </button>
          </div>
          <nav className="container mt-8 flex flex-col items-center space-y-6 text-center">
            <Link
              href="/"
              className="text-lg font-medium text-foreground transition-colors hover:text-black"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg font-medium text-foreground transition-colors hover:text-black"
                onClick={() => setIsMenuOpen(false)}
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