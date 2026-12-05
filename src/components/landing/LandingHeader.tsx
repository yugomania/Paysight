"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

function LandingLogo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm bg-white text-[#0A0F1E] select-none"
        aria-hidden="true"
      >
        P
      </div>
      <span className="font-bold text-lg tracking-tight text-white">
        PaySight
      </span>
      <span className="hidden sm:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#1E2D40] text-[#60A5FA] border border-[#1E3A5F]">
        v2.0
      </span>
    </Link>
  );
}

export function LandingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0A0F1E]/90 backdrop-blur-md border-b border-[#1E2D40]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <LandingLogo />

        <nav className="hidden md:flex items-center gap-6 text-sm text-[#8B9AB5]">
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/auth/login"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium text-[#8B9AB5] hover:text-white hover:bg-[#1E2D40] transition-all"
          >
            Sign In
          </Link>
          <Link
            href="/auth/signup"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors shadow-lg shadow-blue-900/30"
          >
            Get Started
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-[#8B9AB5] hover:text-white hover:bg-[#1E2D40] transition-colors"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#1E2D40] bg-[#0A0F1E] px-4 py-4 space-y-2">
          <a
            href="#features"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm text-[#8B9AB5] hover:text-white hover:bg-[#1E2D40]"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm text-[#8B9AB5] hover:text-white hover:bg-[#1E2D40]"
          >
            How It Works
          </a>
          <a
            href="#about"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm text-[#8B9AB5] hover:text-white hover:bg-[#1E2D40]"
          >
            About
          </a>
          <div className="pt-2 border-t border-[#1E2D40] flex flex-col gap-2">
            <Link
              href="/auth/login"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-[#111827] border border-[#1E2D40] hover:bg-[#1E2D40]"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8]"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
