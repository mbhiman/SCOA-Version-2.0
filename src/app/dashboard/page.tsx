import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/ui/navbar";

export const metadata: Metadata = {
  title: "Dashboard",
};

/* ── Mock data ─────────────────────────────────────────────────────────── */

const stats = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
      </svg>
    ),
    value: "65%",
    label: "Course Progress",
    sub: "Module 4 of 6 complete",
    trend: "+5% this week",
    trendUp: true,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    value: "28",
    label: "OJT Days Left",
    sub: "Of 45-day paid training",
    trend: "On schedule",
    trendUp: null,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    value: "87",
    label: "Assessment Score",
    sub: "Last test — Warehouse Ops",
    trend: "+3 from previous",
    trendUp: true,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
      </svg>
    ),
    value: "2/3",
    label: "Certifications",
    sub: "Earned so far",
    trend: "1 pending review",
    trendUp: null,
  },
];

const activities = [
  {
    text: "Completed Warehouse Safety Module",
    sub: "Module 3 — Advanced",
    time: "2 hours ago",
    badge: "Completed",
    badgeVariant: "badge-secondary",
  },
  {
    text: "New batch started in Bengaluru",
    sub: "Batch #WH-2024-BLR-07",
    time: "Yesterday",
    badge: "New Batch",
    badgeVariant: "badge-primary",
  },
  {
    text: "Certificate issued — Basic Logistics",
    sub: "Credential ID: SCOA-2024-BL-1182",
    time: "3 days ago",
    badge: "Issued",
    badgeVariant: "badge-accent",
  },
  {
    text: "Assessment submitted — Inventory Mgmt",
    sub: "Score pending review",
    time: "Last week",
    badge: "Pending",
    badgeVariant: "badge-muted",
  },
  {
    text: "Enrolled in Supply Chain Program",
    sub: "45-day OJT starts Monday",
    time: "2 weeks ago",
    badge: "Enrolled",
    badgeVariant: "badge-primary",
  },
];

const programs = [
  {
    name: "Warehouse Operations",
    desc: "Inventory, safety, and equipment handling",
    progress: 65,
    status: "In Progress",
    statusVariant: "badge-primary",
  },
  {
    name: "Delivery Partner Training",
    desc: "Route planning and last-mile delivery",
    progress: 100,
    status: "Completed",
    statusVariant: "badge-secondary",
  },
  {
    name: "Data Entry Fundamentals",
    desc: "ERP systems and data accuracy",
    progress: 30,
    status: "In Progress",
    statusVariant: "badge-primary",
  },
];

const quickActions = [
  {
    title: "Continue Learning",
    desc: "Pick up from Module 4 — Inventory Systems",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="5 3 19 12 5 21 5 3"/>
      </svg>
    ),
  },
  {
    title: "Download Certificate",
    desc: "Basic Logistics — issued 3 days ago",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
    ),
  },
  {
    title: "Book Assessment",
    desc: "Final exam available — Warehouse Ops",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
  },
];

/* ══════════════════════════════════════════════════════════════════════════ */

/**
 * Student Dashboard
 *
 * Utility usage map:
 *   container-page → every section wrapper (consistent max-width + padding)
 *   section        → vertical rhythm between major content blocks
 *   stat-card      → 4 metric cards in the stats row
 *   card           → main content panels (Activity, Programs containers)
 *   card-muted     → each program item inside the Programs panel
 *   card-glass     → Quick Actions panel
 *   list-item      → each row in the Recent Activity feed
 *   badge + variants → status labels throughout
 *   brand-label    → "SCOA Portal" header label
 *   flex-center    → icon containers
 */
export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-16">

        {/* ── Welcome Header ───────────────────────────────────────────── */}
        <div className="border-b border-border bg-card">
          <div className="container-page py-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="brand-label mb-1">SCOA Portal</p>
                <h1 className="text-2xl font-bold text-foreground">
                  Welcome back, Bhiman 👋
                </h1>
                <p className="text-muted text-sm mt-1 font-ui">
                  Batch WH-2024-SLG · Warehouse Operations Program
                </p>
              </div>
              <Link href="/login" className="btn-secondary text-sm !px-4 !py-2">
                Sign Out
              </Link>
            </div>
          </div>
        </div>

        {/* ── Stats Row ────────────────────────────────────────────────── */}
        {/*
         * stat-card: replaces
         *   "rounded-2xl border border-border bg-card flex flex-col gap-2 p-6"
         *   used 4× here, and will repeat on every dashboard variant
         */}
        <div className="container-page section">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="flex items-start justify-between">
                  <div className="flex-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                    {stat.icon}
                  </div>
                  {stat.trendUp !== undefined && (
                    <span className={`badge ${stat.trendUp ? "badge-secondary" : "badge-muted"}`}>
                      {stat.trendUp ? "↑" : "—"} {stat.trend}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground leading-none">
                    {stat.value}
                  </p>
                  <p className="text-foreground font-semibold font-ui text-sm mt-1">
                    {stat.label}
                  </p>
                  <p className="text-muted text-xs font-ui mt-0.5">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Main Grid: Activity + Programs ───────────────────────────── */}
        <div className="container-page pb-8">
          <div className="grid lg:grid-cols-3 gap-6">

            {/* ── Recent Activity (2/3 width) ─────────────────────────── */}
            {/*
             * card: the outer panel
             * list-item: each row — replaces
             *   "flex items-center gap-3 px-4 py-3.5 border-b border-border
             *    last:border-0 hover:bg-muted/5 transition-colors"
             *   used 5× here, would be used 10-20× across a real dashboard
             */}
            <div className="lg:col-span-2">
              <div className="card overflow-hidden">
                <div className="flex items-center justify-between px-6 pt-6 pb-4">
                  <h2 className="text-lg font-bold text-foreground">
                    Recent Activity
                  </h2>
                  <button className="font-ui text-primary text-sm font-medium hover:underline">
                    View all
                  </button>
                </div>

                <div>
                  {activities.map((item) => (
                    /*
                     * list-item is the workhorse utility here.
                     * Without it, each row is:
                     *   "flex items-center gap-3 px-4 py-3.5 border-b
                     *    border-border last:border-0 transition-colors
                     *    duration-150 hover:bg-muted/6"
                     * Over 5 rows = 40+ repeated class tokens → 1 class
                     */
                    <div key={item.text} className="list-item">
                      {/* Activity icon dot */}
                      <div className="flex-center w-9 h-9 rounded-full bg-primary/10 text-primary shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                          stroke="currentColor" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </div>

                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {item.text}
                        </p>
                        <p className="text-xs text-muted font-ui">{item.sub}</p>
                      </div>

                      {/* Right: badge + time */}
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className={`badge ${item.badgeVariant}`}>
                          {item.badge}
                        </span>
                        <span className="text-muted text-[11px] font-ui">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Enrolled Programs (1/3 width) ───────────────────────── */}
            {/*
             * card-muted: lighter surface for secondary/nested panels.
             * Without it: "rounded-2xl border border-border bg-background/80 p-4"
             * on every program item = 3× repetition here + on every list page
             */}
            <div className="flex flex-col gap-4">
              <div className="card overflow-hidden">
                <div className="px-6 pt-6 pb-4">
                  <h2 className="text-lg font-bold text-foreground">
                    Your Programs
                  </h2>
                </div>

                <div className="px-4 pb-4 flex flex-col gap-3">
                  {programs.map((prog) => (
                    <div key={prog.name} className="card-muted">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {prog.name}
                          </p>
                          <p className="text-muted text-xs font-ui mt-0.5">
                            {prog.desc}
                          </p>
                        </div>
                        <span className={`badge ${prog.statusVariant} shrink-0`}>
                          {prog.status}
                        </span>
                      </div>

                      {/* Progress bar */}
                      <div className="mt-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted font-ui">Progress</span>
                          <span className="text-xs font-semibold text-foreground font-ui">
                            {prog.progress}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-border overflow-hidden">
                          <div
                            className="h-full rounded-full bg-primary transition-all duration-500"
                            style={{ width: `${prog.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Quick Actions ────────────────────────────────────────────── */}
        {/*
         * card-glass: frosted-glass treatment for action prompts.
         * Creates visual hierarchy — this panel "floats" above the page
         * without being as heavy as `card`.
         */}
        <div className="container-page pb-12">
          <h2 className="text-lg font-bold text-foreground mb-4">
            Quick Actions
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {quickActions.map((action) => (
              <Link key={action.title} href={action.href} className="card-glass group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex-center w-9 h-9 rounded-lg bg-primary/10 text-primary
                    group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                    {action.icon}
                  </div>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary
                    transition-colors duration-200">
                    {action.title}
                  </p>
                </div>
                <p className="text-muted text-xs font-ui leading-relaxed">
                  {action.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
