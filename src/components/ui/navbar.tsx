"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { fadeIn } from "@/lib/animations";

function SunIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
    </svg>
  );
}

const NAV_LINKS = [
  { href: "/",              label: "Home"         },
  { href: "/courses/warehouse",    label: "Warehouse"    },
  { href: "/courses/data-entry",   label: "Data Entry"   },
  { href: "/courses/supply-chain", label: "Supply Chain" },
  { href: "/dashboard",    label: "Dashboard"    },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted,  setMounted]  = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-card/95 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-card border-b border-border"
        )}
      >
        <div className="container-page">
          <div className="flex items-center justify-between h-16">

            {/* ── Logo ─────────────────────────────────────────────────── */}
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/images/logo1.png"
                alt="Flipkart SCOA — Supply Chain Operations Academy"
                width={180}
                height={44}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>

            {/* ── Desktop nav ───────────────────────────────────────────── */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-ui text-sm font-medium px-3 py-2 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors duration-150"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* ── Right actions ────────────────────────────────────────── */}
            <div className="flex items-center gap-2">
              {mounted && (
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="flex-center w-9 h-9 rounded-lg border border-border text-muted hover:text-foreground hover:bg-background transition-colors duration-200"
                  aria-label="Toggle dark mode"
                >
                  {theme === "dark" ? <SunIcon /> : <MoonIcon />}
                </motion.button>
              )}

              <Link
                href="/login"
                className="hidden md:inline-flex btn-primary !px-4 !py-2 !text-sm"
              >
                Sign In
              </Link>

              {/* Mobile hamburger */}
              <button
                className="md:hidden flex-center w-9 h-9 rounded-lg border border-border text-muted"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  {mobileOpen
                    ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                    : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
                  }
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile menu ───────────────────────────────────────────────── */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 pb-4 pt-2 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block font-ui text-sm font-medium px-3 py-2.5 rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-border">
              <Link href="/login" className="btn-primary w-full text-center !py-2.5 !text-sm">
                Sign In
              </Link>
            </div>
          </div>
        )}
      </motion.nav>
    </>
  );
}
