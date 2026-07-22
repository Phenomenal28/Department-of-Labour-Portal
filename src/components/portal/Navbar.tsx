"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Jobs", path: "/jobs" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full z-50 relative">
      {/* Top gold accent bar */}
      <div className="h-1 bg-gov-gold w-full" />

      {/* Main nav */}
      <nav className="gov-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo / Brand */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <Image
                src="/sa-coat-of-arms-logo.png"
                alt="South Africa Coat of Arms"
                width={56}
                height={56}
                className="h-10 sm:h-14 w-auto"
              />
              <div className="leading-tight">
                <span className="text-sm sm:text-base font-bold tracking-wide block text-gov-gold font-heading">
                  employment &amp; labour
                </span>
                <span className="text-[10px] sm:text-xs opacity-80 block">
                  Department of<br />REPUBLIC OF SOUTH AFRICA
                </span>
              </div>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                      active
                        ? "bg-white/20 text-gov-gold"
                        : "text-white hover:bg-white/10 hover:text-gov-gold"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/admin"
                className="ml-3 inline-flex items-center gap-2 px-5 py-2 bg-gov-gold text-gov-green-dark text-sm font-bold rounded hover:bg-gov-gold-dark transition-colors"
              >
                <Shield className="w-4 h-4" />
                Admin Login
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-white/10"
            >
              <div className="px-4 py-3 space-y-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded text-sm font-medium hover:bg-white/10 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 mt-2 bg-gov-gold text-gov-green-dark text-sm font-bold rounded text-center"
                >
                  Admin Login
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}