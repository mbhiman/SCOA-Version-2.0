"use client";

import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

const ROUTE_LABELS: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/registrations": "Registrations",
  "/admin/settings": "Settings",
};

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  );
}

export default function AdminTopNav() {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const routeKey = Object.keys(ROUTE_LABELS).find((k) => pathname.startsWith(k));
  const label = routeKey ? ROUTE_LABELS[routeKey] : "Admin";
  const isDetail = pathname.split("/").length > 3;

  return (
    <header className="flex items-center justify-between h-16 px-6 border-b border-border bg-card shrink-0">
      <div className="flex items-center gap-2 text-sm">
        <Link href="/admin/dashboard" className="text-muted hover:underline">
          Admin
        </Link>
        <span className="text-muted">/</span>

        {isDetail ? (
          <>
            <Link
              href={`/${pathname.split("/").slice(1, 3).join("/")}`}
              className="text-muted hover:underline"
            >
              {label}
            </Link>
            <span className="text-muted">/</span>
            <span className="font-semibold text-foreground">
              {pathname.split("/").pop()}
            </span>
          </>
        ) : (
          <span className="font-semibold text-foreground">{label}</span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          className="relative w-9 h-9 flex items-center justify-center rounded-lg border border-border text-muted transition-colors hover:bg-background"
          title="Notifications"
        >
          <BellIcon />
          <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] font-bold rounded-full flex items-center justify-center text-white bg-primary">
            3
          </span>
        </button>

        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-border text-muted transition-colors hover:bg-background"
            title="Toggle theme"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        )}

        <button className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-lg border border-border transition-colors hover:bg-background">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white bg-primary">
            SA
          </div>
          <span className="text-sm font-medium text-foreground">Super Admin</span>
        </button>
      </div>
    </header>
  );
}