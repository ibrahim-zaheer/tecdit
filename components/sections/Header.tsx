"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import ThemeToggle from "../ui/ThemeToggle";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll to add shadow and white background to the header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "About Us", href: "#about" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 dark:bg-slate-950/95 shadow-md border-b border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="#"
              className="flex items-center gap-2 group focus-visible:outline-none"
              aria-label="TECDIT Home"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-teal-600 to-teal-500 flex items-center justify-center text-white font-heading font-black text-xl tracking-tight shadow-md shadow-teal-500/10 group-hover:from-teal-700 group-hover:to-teal-600 transition-colors">
                T
              </div>
              <span className="font-heading font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                TECDIT<span className="text-teal-600">.</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Desktop Main Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans font-medium text-sm text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-teal-600 after:transition-all hover:after:w-full"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA Button (Sticky visible on scroll) */}
            <div className="hidden md:flex items-center gap-4">
              <ThemeToggle />
              <Button href="#contact" variant="primary" size="sm">
                Book a Free Call
              </Button>
            </div>

            {/* Mobile Menu Hamburger */}
            <div className="flex md:hidden items-center gap-2">
              <ThemeToggle />
              <button
                onClick={toggleMobileMenu}
                className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      <div
        className={`fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMobileMenu}
      />
      <div
        className={`fixed top-0 bottom-0 right-0 z-50 w-full max-w-xs bg-white dark:bg-slate-950 p-6 shadow-2xl transition-transform duration-300 transform md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8 border-b border-slate-100 dark:border-slate-800 pb-4">
          <span className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
            Navigation Menu
          </span>
          <button
            onClick={closeMobileMenu}
            className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-5 mb-8" aria-label="Mobile Navigation Drawer">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMobileMenu}
              className="font-sans font-semibold text-base text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white block py-2 border-b border-slate-50 dark:border-slate-900/50"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <Button href="#contact" variant="primary" onClick={closeMobileMenu} className="w-full text-center">
            Book a Free Call
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button href="#contact" variant="secondary" onClick={closeMobileMenu} className="w-full text-center">
            Get a Free Quote
          </Button>
        </div>
      </div>
    </>
  );
}
