import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  MOCK_REGISTRATIONS,
  COURSE_LABELS,
  STATUS_CONFIG,
  COURSE_COLOR,
  formatDate,
  type CourseSlug,
} from "@/lib/mock-registrations";

export const metadata: Metadata = { title: "Dashboard" };

const total    = MOCK_REGISTRATIONS.length;
const approved = MOCK_REGISTRATIONS.filter((r) => r.status === "approved").length;
const pending  = MOCK_REGISTRATIONS.filter((r) => r.status === "pending" || r.status === "under-review").length;
const rejected = MOCK_REGISTRATIONS.filter((r) => r.status === "rejected").length;

const byCourse = Object.entries(COURSE_LABELS).map(([slug, label]) => ({
  slug: slug as CourseSlug,
  label,
  count: MOCK_REGISTRATIONS.filter((r) => r.course === slug).length,
}));

const recentRegs = [...MOCK_REGISTRATIONS]
  .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
  .slice(0, 8);

const stateBreakdown = Object.entries(
  MOCK_REGISTRATIONS.reduce<Record<string, number>>((acc, r) => {
    acc[r.state] = (acc[r.state] ?? 0) + 1; return acc;
  }, {})
).sort(([, a], [, b]) => b - a).slice(0, 5);

/*
 * KPI colours come from DATA (hex values representing semantic meanings like
 * "success green", "warning amber", "error red") — these are NOT design tokens
 * and vary per card, so inline styles are KEPT for these specific properties.
 */
const kpis = [
  { label: "Total Registrations", value: total,    change: "+12.4%", up: true,  color: "#2874F0", bg: "#eff6ff", icon: "📋" },
  { label: "Approved",            value: approved,  change: "+8.1%",  up: true,  color: "#10b981", bg: "#ecfdf5", icon: "✅" },
  { label: "Pending / In-Review", value: pending,   change: "+3.2%",  up: true,  color: "#f59e0b", bg: "#fffbeb", icon: "⏳" },
  { label: "Rejected",            value: rejected,  change: "-1.5%",  up: false, color: "#ef4444", bg: "#fef2f2", icon: "❌" },
];

const dailyData = Array.from({ length: 14 }, (_, i) => ({
  day:   i,
  count: 2 + Math.floor(Math.abs(Math.sin(i * 0.7) * 8)),
}));
const maxBar = Math.max(...dailyData.map((d) => d.count));

/* Rank badge colours for Top States — static ordered palette, not design tokens */
const RANK_COLORS = ["#2874F0", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444"];

export default function AdminDashboard() {
  return (
    <div className="space-y-6 max-w-[1200px]">

      {/* ── Page header ─────────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          {/* text-foreground → color: var(--foreground) */}
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          {/* text-muted → color: var(--muted) */}
          <p className="text-sm mt-1 text-muted">SCOA registration overview · updated just now</p>
        </div>
        {/* bg-primary → background-color: var(--primary) */}
        <Link
          href="/admin/registrations"
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-primary transition-opacity hover:opacity-90"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          View All Registrations
        </Link>
      </div>

      {/* ── KPI cards ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          /*
           * bg-card border-border → token utilities
           * k.bg, k.color, k.up colors: from data config (semantic hex) — KEPT inline
           */
          <div
            key={k.label}
            className="rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-medium text-muted">{k.label}</p>
              {/* k.bg is a data-driven icon background — KEPT inline */}
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-base"
                style={{ background: k.bg }}
              >
                {k.icon}
              </div>
            </div>
            <p className="text-2xl font-bold tabular-nums text-foreground">
              {k.value.toLocaleString()}
            </p>
            {/* k.up colours are data-driven semantic colours — KEPT inline */}
            <p
              className="text-xs mt-1 font-medium"
              style={{ color: k.up ? "#10b981" : "#ef4444" }}
            >
              {k.up ? "↑" : "↓"} {k.change} vs last month
            </p>
          </div>
        ))}
      </div>

      {/* ── Row 2: by course + daily bar chart ───────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-5">

        {/* Course breakdown */}
        {/* bg-card border-border replace style={{ background: "var(--card)", borderColor: "var(--border)" }} */}
        <div className="rounded-xl border border-border bg-card">
          {/* border-b border-border replace style={{ borderColor: "var(--border)" }} */}
          <div className="px-5 py-4 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">By Course</h2>
            <p className="text-xs mt-0.5 text-muted">Registration split across programs</p>
          </div>
          <div className="p-5 space-y-4">
            {byCourse.map((c) => {
              const pct = Math.round((c.count / total) * 100);
              const cc  = COURSE_COLOR[c.slug];
              return (
                <div key={c.slug}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium truncate pr-2 text-foreground">{c.label}</span>
                    {/* cc.color is data-driven course colour — KEPT inline */}
                    <span className="text-xs font-semibold tabular-nums shrink-0" style={{ color: cc.color }}>
                      {c.count} ({pct}%)
                    </span>
                  </div>
                  {/* bg-background → background-color: var(--background) */}
                  <div className="h-2 rounded-full overflow-hidden bg-background">
                    {/*
                     * width is a dynamic % calculation — KEPT inline (no Tailwind equivalent)
                     * cc.color is data-driven — KEPT inline
                     */}
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, background: cc.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily registrations bar chart */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Daily Registrations</h2>
              <p className="text-xs mt-0.5 text-muted">Last 14 days</p>
            </div>
            {/* bg-background text-muted replaces style={{ background: "var(--background)", color: "var(--muted)" }} */}
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-background text-muted">
              {dailyData.reduce((s, d) => s + d.count, 0)} total
            </span>
          </div>
          <div className="p-5">
            <div className="flex items-end gap-1.5 h-36">
              {dailyData.map((d) => {
                const h       = Math.max(8, Math.round((d.count / maxBar) * 100));
                const isToday = d.day === dailyData.length - 1;
                return (
                  <div
                    key={d.day}
                    className="flex-1 flex flex-col items-center gap-1 group"
                    title={`Day -${13 - d.day}: ${d.count} registrations`}
                  >
                    {/*
                     * height % is a runtime calculation — KEPT inline (Tailwind can't express arbitrary %)
                     * minHeight is a non-standard value — KEPT inline
                     * background: token-conditional → cn() with bg-primary / bg-border
                     *   bg-border → background-color: var(--color-border) = var(--border)
                     */}
                    <div
                      className={cn(
                        "w-full rounded-t-sm transition-opacity group-hover:opacity-80",
                        isToday ? "bg-primary" : "bg-border"
                      )}
                      style={{ height: `${h}%`, minHeight: "8px" }}
                    />
                  </div>
                );
              })}
            </div>
            {/* text-muted replaces style={{ color: "var(--muted)" }} */}
            <div className="flex justify-between mt-2 text-[10px] text-muted">
              <span>14d ago</span>
              <span>7d ago</span>
              <span>Today</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Row 3: recent table + state breakdown ────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-5">

        {/* Recent registrations table */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Recent Registrations</h2>
              <p className="text-xs mt-0.5 text-muted">Latest 8 submissions</p>
            </div>
            {/* text-primary → color: var(--primary) */}
            <Link href="/admin/registrations" className="text-xs font-medium text-primary hover:underline">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                {/*
                 * border-b border-border replaces style={{ borderBottom: "1px solid var(--border)" }}
                 */}
                <tr className="border-b border-border">
                  {["ID", "Name", "Course", "Status", "Submitted"].map((h) => (
                    /*
                     * text-muted bg-background → replace
                     * style={{ color: "var(--muted)", background: "var(--background)" }}
                     */
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted bg-background"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentRegs.map((r, i) => {
                  const sc = STATUS_CONFIG[r.status];
                  const cc = COURSE_COLOR[r.course];
                  return (
                    /*
                     * Row bottom border: conditional class replaces
                     * style={{ borderBottom: i < x ? "1px solid var(--border)" : "none" }}
                     * hover:bg-background replaces hover:bg-[var(--background)]
                     */
                    <tr
                      key={r.id}
                      className={cn(
                        "hover:bg-background transition-colors",
                        i < recentRegs.length - 1 && "border-b border-border"
                      )}
                    >
                      <td className="px-4 py-3">
                        {/* text-muted replaces style={{ color: "var(--muted)" }} */}
                        <Link href={`/admin/registrations/${r.id}`} className="font-mono text-xs text-muted hover:underline">
                          {r.id}
                        </Link>
                      </td>
                      <td className="px-4 py-3 font-medium text-foreground">
                        {r.firstName} {r.lastName}
                      </td>
                      <td className="px-4 py-3">
                        {/* cc.color / cc.bg: data-driven course colours — KEPT inline */}
                        <span
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium"
                          style={{ color: cc.color, background: cc.bg }}
                        >
                          {COURSE_LABELS[r.course]}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {/* sc.color / sc.bg: data-driven status colours — KEPT inline */}
                        <span
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium"
                          style={{ color: sc.color, background: sc.bg }}
                        >
                          {sc.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted">{formatDate(r.submittedAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* State breakdown + quick actions */}
        <div className="rounded-xl border border-border bg-card">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">Top States</h2>
            <p className="text-xs mt-0.5 text-muted">Registrations by state</p>
          </div>
          <div className="p-5 space-y-3">
            {stateBreakdown.map(([state, count], idx) => (
              <div key={state} className="flex items-center gap-3">
                {/*
                 * Rank badge background is a positional fixed palette (rank 1=blue,
                 * rank 2=green, etc.) — not a design token, KEPT inline.
                 */}
                <span
                  className="w-5 h-5 rounded-full flex-center text-[10px] font-bold text-white shrink-0"
                  style={{ background: RANK_COLORS[idx] }}
                >
                  {idx + 1}
                </span>
                <span className="flex-1 text-sm truncate text-foreground">{state}</span>
                <span className="text-sm font-semibold tabular-nums shrink-0 text-foreground">{count}</span>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <div className="px-5 pb-5">
            <div className="border-t border-border pt-4 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide mb-2 text-muted">
                Quick Actions
              </p>
              {[
                { label: "Approve all pending", href: "/admin/registrations?status=pending", icon: "✅" },
                { label: "Export to CSV",        href: "#",                                    icon: "📤" },
                { label: "Send batch SMS",       href: "#",                                    icon: "💬" },
              ].map((a) => (
                /*
                 * border-border replaces style={{ borderColor: "var(--border)" }}
                 * hover:bg-background replaces hover:bg-[var(--background)]
                 */
                <Link
                  key={a.label}
                  href={a.href}
                  className="flex items-center gap-2.5 p-2.5 rounded-lg border border-border transition-colors hover:bg-background"
                >
                  <span className="text-base">{a.icon}</span>
                  <span className="text-xs font-medium text-foreground">{a.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Status summary strip ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {Object.entries(STATUS_CONFIG).map(([status, sc]) => {
          const count = MOCK_REGISTRATIONS.filter((r) => r.status === status).length;
          return (
            /* bg-card border-border replaces style={{ background: "var(--card)", borderColor: "var(--border)" }} */
            <Link
              key={status}
              href={`/admin/registrations?status=${status}`}
              className="rounded-xl border border-border bg-card p-4 text-center transition-shadow hover:shadow-sm"
            >
              {/* sc.color is data-driven status colour — KEPT inline */}
              <p className="text-xl font-bold tabular-nums" style={{ color: sc.color }}>{count}</p>
              <p className="text-xs mt-1 font-medium text-muted">{sc.label}</p>
            </Link>
          );
        })}
      </div>

    </div>
  );
}
