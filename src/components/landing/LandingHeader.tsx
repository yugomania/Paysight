"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#showcase", label: "Showcase" },
  { href: "#faq", label: "FAQ" },
];

function LandingLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E32636] rounded-md"
    >
      <div
        className="relative w-9 h-9 rounded-lg flex items-center justify-center font-extrabold text-base bg-[#0B0B0B] text-white select-none transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        P
        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#E32636] ring-2 ring-white" />
      </div>
      <span className="font-extrabold text-xl tracking-tight text-[#0B0B0B]">
        PaySight
      </span>
      <span className="hidden sm:inline-flex items-center text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#F5F5F5] text-[#222222] border border-[#E5E5E5]">
        v2.0
      </span>
    </Link>
  );
}

export function LandingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <LandingLogo />

        {/* Desktop navigation */}
        <nav
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#222222]"
          aria-label="Primary"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#0B0B0B] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#E32636] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E32636] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions + mobile menu trigger */}
        <div className="flex items-center gap-3">
          <Link
            href="/auth/login"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold text-[#0B0B0B] bg-white border border-[#D4D4D4] hover:border-[#0B0B0B] hover:bg-[#F5F5F5] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0B]"
          >
            Sign In
          </Link>
          <Link
            href="/auth/signup"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#E32636] hover:bg-[#C81E2D] text-white text-sm font-semibold transition-all shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636]"
          >
            Get Started
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-[#0B0B0B] border border-[#E5E5E5] hover:bg-[#F5F5F5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636]"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-site-menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-site-menu"
          className="md:hidden border-t border-[#E5E5E5] bg-white px-4 py-5 space-y-2 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#222222] hover:text-[#0B0B0B] hover:bg-[#F5F5F5] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#E5E5E5] flex flex-col gap-2.5">
            <Link
              href="/auth/login"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold text-[#0B0B0B] bg-white border border-[#0B0B0B] hover:bg-[#F5F5F5] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#E32636] hover:bg-[#C81E2D] transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
