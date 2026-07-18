import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "About Us", href: "#about" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-900">
          
          {/* Logo & Tagline */}
          <div className="md:col-span-5 flex flex-col items-start max-w-sm">
            <Link
              href="#"
              className="flex items-center gap-2 mb-4 focus-visible:outline-none"
              aria-label="TECDIT Home"
            >
              <Image
                src="/logo.jpeg"
                alt="TECDIT Logo"
                width={32}
                height={32}
                className="rounded-lg object-contain bg-white border border-slate-800"
              />
              <span className="font-heading font-extrabold text-lg tracking-tight text-white">
                TECDIT<span className="text-teal-600">.</span>
              </span>
            </Link>
            <p className="font-sans text-xs text-slate-450 leading-relaxed mb-6">
              We design and build high-converting, professional websites for local and small businesses. We speak plain English, agree on fixed prices, and guarantee 100% satisfaction.
            </p>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-sans text-teal-400 font-semibold tracking-wider uppercase border border-teal-900 bg-teal-950/30 px-3 py-1 rounded-full">
              Serving local businesses since 2023
            </span>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-heading font-bold text-xs text-white uppercase tracking-wider mb-4">
              Explore Site
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-sans text-xs hover:text-white transition-colors block py-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h3 className="font-heading font-bold text-xs text-white uppercase tracking-wider mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase text-slate-500 font-bold font-heading">
                    Email Us
                  </span>
                  <a
                    href="mailto:hello@tecdit.com" // PLACEHOLDER EMAIL: Swap with real email address
                    className="font-sans text-xs text-slate-350 hover:text-white transition-colors"
                  >
                    hello@tecdit.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase text-slate-500 font-bold font-heading">
                    Call / Text Us
                  </span>
                  <a
                    href="tel:+1234567890" // PLACEHOLDER PHONE: Swap with real phone number
                    className="font-sans text-xs text-slate-350 hover:text-white transition-colors"
                  >
                    +1 (123) 456-7890
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase text-slate-500 font-bold font-heading">
                    Service Area
                  </span>
                  <span className="font-sans text-xs text-slate-350">
                    Local & nationwide support
                  </span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500">
          <p>© {currentYear} TECDIT Agency. All rights reserved. Code design ownership is 100% client owned.</p>
          
          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="Website">
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
