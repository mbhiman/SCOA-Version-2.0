"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  MOCK_REGISTRATIONS,
  COURSE_LABELS,
  STATUS_CONFIG,
  COURSE_COLOR,
  formatDate,
  type RegStatus,
  type CourseSlug,
  type Registration,
} from "@/lib/mock-registrations";

type SortKey = "submittedAt" | "firstName" | "status" | "course";
type SortDir = "asc" | "desc";
const PAGE_SIZE = 15;

/* ── Sortable column header ──────────────────────────────────────────────── */
function SortTh({
  label, sortKey, current, dir, onSort,
}: {
  label: string; sortKey: SortKey;
  current: SortKey; dir: SortDir;
  onSort: (k: SortKey) => void;
}) {
  const active = current === sortKey;
  return (
    /*
     * text-muted bg-background →
     *   color: var(--muted), background-color: var(--background)
     * Replaces: style={{ color: "var(--muted)", background: "var(--background)" }}
     */
    <th
      className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide cursor-pointer select-none group text-muted bg-background"
      onClick={() => onSort(sortKey)}
    >
      <span className="flex items-center gap-1">
        {/*
         * text-foreground / group-hover:text-foreground →
         *   color: var(--foreground)
         * Replaces: "text-[var(--foreground)]" and "group-hover:text-[var(--foreground)]"
         */}
        <span className={active ? "text-foreground" : "group-hover:text-foreground transition-colors"}>
          {label}
        </span>
        <span className="opacity-50">{active ? (dir === "asc" ? "↑" : "↓") : "↕"}</span>
      </span>
    </th>
  );
}

/* ── Native select shared class string ──────────────────────────────────────
 * bg-background border-border text-foreground →
 *   background-color: var(--background)
 *   border-color: var(--border)
 *   color: var(--foreground)
 * Replaces: style={{ background: "var(--background)", borderColor: "var(--border)", color: "var(--foreground)" }}
 * ─────────────────────────────────────────────────────────────────────────── */
const selectCls = "px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm outline-none cursor-pointer appearance-none";
const inputCls  = "px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm outline-none";

export default function RegistrationsPage() {
  const [search,       setSearch]       = useState("");
  const [courseFilter, setCourseFilter] = useState<CourseSlug | "all">("all");
  const [statusFilter, setStatusFilter] = useState<RegStatus | "all">("all");
  const [stateFilter,  setStateFilter]  = useState("all");
  const [dateFrom,     setDateFrom]     = useState("");
  const [dateTo,       setDateTo]       = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("submittedAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page,    setPage]    = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const handleSort = (k: SortKey) => {
    if (k === sortKey) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else { setSortKey(k); setSortDir("asc"); }
    setPage(1);
  };

  const uniqueStates = useMemo(
    () => [...new Set(MOCK_REGISTRATIONS.map((r) => r.state))].sort(),
    []
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    let rows = MOCK_REGISTRATIONS.filter((r) => {
      if (courseFilter !== "all" && r.course !== courseFilter) return false;
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (stateFilter  !== "all" && r.state  !== stateFilter)  return false;
      if (dateFrom && r.submittedAt < dateFrom) return false;
      if (dateTo   && r.submittedAt > dateTo + "T23:59:59") return false;
      if (q && !(
        `${r.firstName} ${r.lastName}`.toLowerCase().includes(q) ||
        r.mobile.includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.state.toLowerCase().includes(q)
      )) return false;
      return true;
    });
    rows = [...rows].sort((a, b) => {
      let va: string = a[sortKey as keyof Registration] as string;
      let vb: string = b[sortKey as keyof Registration] as string;
      if (sortKey === "firstName") { va = `${a.firstName} ${a.lastName}`; vb = `${b.firstName} ${b.lastName}`; }
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ?  1 : -1;
      return 0;
    });
    return rows;
  }, [search, courseFilter, statusFilter, stateFilter, dateFrom, dateTo, sortKey, sortDir]);

  const totalPages  = Math.ceil(filtered.length / PAGE_SIZE);
  const pageRows    = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const hasFilters  = search || courseFilter !== "all" || statusFilter !== "all" || stateFilter !== "all" || dateFrom || dateTo;
  const allSelected = pageRows.length > 0 && pageRows.every((r) => selected.has(r.id));

  const resetFilters = () => {
    setSearch(""); setCourseFilter("all"); setStatusFilter("all");
    setStateFilter("all"); setDateFrom(""); setDateTo(""); setPage(1);
  };
  const toggleAll = () => {
    const next = new Set(selected);
    if (allSelected) pageRows.forEach((r) => next.delete(r.id));
    else             pageRows.forEach((r) => next.add(r.id));
    setSelected(next);
  };
  const toggleRow = (id: string) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  return (
    <div className="space-y-5 max-w-[1200px]">

      {/* Page header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Registrations</h1>
          <p className="text-sm mt-1 text-muted">
            {filtered.length} of {MOCK_REGISTRATIONS.length} registrations
          </p>
        </div>
        <div className="flex items-center gap-2">
          {selected.size > 0 && (
            /*
             * bg-primary text-white →
             *   background-color: var(--primary), color: white
             * Replaces: style={{ background: "var(--primary)", color: "#fff" }}
             */
            <span className="text-xs font-medium px-3 py-1.5 rounded-lg bg-primary text-white">
              {selected.size} selected
            </span>
          )}
          {/*
           * border-border text-foreground →
           *   border-color: var(--border), color: var(--foreground)
           * hover:bg-background → hover background-color: var(--background)
           * Replaces: style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
           */}
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-foreground text-sm font-medium transition-colors hover:bg-background">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Export CSV
          </button>
        </div>
      </div>

      {/* ── Filter bar ──────────────────────────────────────────────────── */}
      {/* bg-card border-border replace style={{ background: "var(--card)", borderColor: "var(--border)" }} */}
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          {/* Search */}
          <div className="relative sm:col-span-2">
            {/* text-muted replaces style={{ color: "var(--muted)" }} */}
            <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </span>
            {/*
             * bg-background border-border text-foreground replace
             * style={{ background: "var(--background)", borderColor: "var(--border)", color: "var(--foreground)" }}
             *
             * focus:border-primary focus:ring-2 focus:ring-primary/20 replace the
             * onFocus/onBlur imperative style manipulation — CSS handles it declaratively
             */}
            <input
              type="text"
              placeholder="Search by name, mobile, ID, or state…"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <select value={courseFilter} onChange={(e) => { setCourseFilter(e.target.value as CourseSlug | "all"); setPage(1); }} className={selectCls}>
            <option value="all">All Courses</option>
            {Object.entries(COURSE_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as RegStatus | "all"); setPage(1); }} className={selectCls}>
            <option value="all">All Statuses</option>
            {Object.entries(STATUS_CONFIG).map(([v, c]) => <option key={v} value={v}>{c.label}</option>)}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select value={stateFilter} onChange={(e) => { setStateFilter(e.target.value); setPage(1); }} className={selectCls}>
            <option value="all">All States</option>
            {uniqueStates.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>

          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-muted">From</label>
            <input type="date" value={dateFrom} onChange={(e) => { setDateFrom(e.target.value); setPage(1); }} className={inputCls} />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-muted">To</label>
            <input type="date" value={dateTo} onChange={(e) => { setDateTo(e.target.value); setPage(1); }} className={inputCls} />
          </div>

          {hasFilters && (
            /* border-border text-muted */
            <button onClick={resetFilters} className="text-xs font-medium px-3 py-2 rounded-lg border border-border text-muted transition-colors hover:bg-background">
              ✕ Clear filters
            </button>
          )}

          {/* Active filter chips */}
          <div className="flex flex-wrap gap-1.5 ml-auto">
            {courseFilter !== "all" && (
              /* bg-primary text-white */
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-primary text-white">
                {COURSE_LABELS[courseFilter]}
                <button onClick={() => setCourseFilter("all")} className="ml-0.5 opacity-70 hover:opacity-100">×</button>
              </span>
            )}
            {statusFilter !== "all" && (
              /* sc.color / sc.bg: data-driven status colours — KEPT inline */
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium"
                style={{ background: STATUS_CONFIG[statusFilter].bg, color: STATUS_CONFIG[statusFilter].color }}
              >
                {STATUS_CONFIG[statusFilter].label}
                <button onClick={() => setStatusFilter("all")} className="ml-0.5 opacity-70 hover:opacity-100">×</button>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Table ───────────────────────────────────────────────────────── */}
      {/* bg-card border-border */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[800px]">
            <thead>
              {/* border-b border-border replaces style={{ borderBottom: "1px solid var(--border)" }} */}
              <tr className="border-b border-border">
                {/* bg-background replaces style={{ background: "var(--background)" }} */}
                <th className="px-4 py-3 w-10 bg-background">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll} className="accent-primary cursor-pointer" />
                </th>
                <SortTh label="ID"        sortKey="submittedAt" current={sortKey} dir={sortDir} onSort={handleSort} />
                <SortTh label="Name"      sortKey="firstName"   current={sortKey} dir={sortDir} onSort={handleSort} />
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted bg-background">Mobile</th>
                <SortTh label="Course"    sortKey="course"      current={sortKey} dir={sortDir} onSort={handleSort} />
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted bg-background">State</th>
                <SortTh label="Status"    sortKey="status"      current={sortKey} dir={sortDir} onSort={handleSort} />
                <SortTh label="Submitted" sortKey="submittedAt" current={sortKey} dir={sortDir} onSort={handleSort} />
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted bg-background">OJT Location</th>
                <th className="px-4 py-3 w-16 bg-background"></th>
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-20 text-center text-sm text-muted">
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-3xl">🔍</span>
                      <span>No registrations match your filters.</span>
                      {hasFilters && (
                        /* text-primary replaces style={{ color: "var(--primary)" }} */
                        <button onClick={resetFilters} className="text-xs underline text-primary">
                          Clear filters
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                pageRows.map((r, i) => {
                  const sc  = STATUS_CONFIG[r.status];
                  const cc  = COURSE_COLOR[r.course];
                  const sel = selected.has(r.id);
                  return (
                    /*
                     * Row styling — three concerns merged into cn():
                     *
                     * 1. Bottom border (conditional):
                     *    style={{ borderBottom: i < x ? "1px solid var(--border)" : "none" }}
                     *    → cn(... i < pageRows.length - 1 && "border-b border-border")
                     *
                     * 2. Selected highlight:
                     *    style={{ background: sel ? "color-mix(…var(--primary)…)" : undefined }}
                     *    → cn(sel ? "bg-primary/5" : "")
                     *    bg-primary/5 = background-color with 5% opacity of --primary
                     *
                     * 3. Hover (previously via onMouseEnter/onMouseLeave imperative JS):
                     *    → cn(sel ? "" : "hover:bg-background")
                     *    Removes the two event handlers entirely.
                     */
                    <tr
                      key={r.id}
                      className={cn(
                        "transition-colors",
                        i < pageRows.length - 1 && "border-b border-border",
                        sel ? "bg-primary/5" : "hover:bg-background"
                      )}
                    >
                      <td className="px-4 py-3.5">
                        <input type="checkbox" checked={sel} onChange={() => toggleRow(r.id)} className="accent-primary cursor-pointer" />
                      </td>
                      <td className="px-4 py-3.5">
                        {/* text-primary replaces style={{ color: "var(--primary)" }} */}
                        <Link href={`/admin/registrations/${r.id}`} className="font-mono text-xs text-primary hover:underline font-medium">
                          {r.id}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          {/* bg-primary replaces style={{ background: "var(--primary)" }} */}
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white bg-primary shrink-0">
                            {r.firstName[0]}{r.lastName[0]}
                          </div>
                          <div>
                            <p className="font-medium text-sm leading-tight text-foreground">{r.firstName} {r.lastName}</p>
                            <p className="text-[11px] leading-tight text-muted">{r.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-sm text-muted">+91 {r.mobile}</td>
                      <td className="px-4 py-3.5">
                        {/* cc.color / cc.bg: data-driven course colours — KEPT inline */}
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium" style={{ color: cc.color, background: cc.bg }}>
                          {COURSE_LABELS[r.course]}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-sm text-muted">{r.state}</td>
                      <td className="px-4 py-3.5">
                        {/* sc.color / sc.bg: data-driven status colours — KEPT inline */}
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium" style={{ color: sc.color, background: sc.bg }}>
                          {sc.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-muted">{formatDate(r.submittedAt)}</td>
                      <td className="px-4 py-3.5 text-xs max-w-[140px] truncate text-muted">{r.ojtDistrict}</td>
                      <td className="px-4 py-3.5">
                        {/* border-border text-muted */}
                        <Link
                          href={`/admin/registrations/${r.id}`}
                          className="w-7 h-7 flex items-center justify-center rounded-lg border border-border text-muted transition-colors hover:bg-background"
                          title="View details"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                          </svg>
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer — border-t border-border */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-border">
          <p className="text-xs text-muted">
            {filtered.length === 0 ? "No results" : (
              <>
                Showing{" "}
                {/* text-foreground replaces style={{ color: "var(--foreground)" }} */}
                <strong className="text-foreground">
                  {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–
                  {Math.min(page * PAGE_SIZE, filtered.length)}
                </strong>
                {" "}of{" "}
                <strong className="text-foreground">{filtered.length}</strong>
                {" "}results
              </>
            )}
          </p>
          <div className="flex items-center gap-1">
            {[
              { label: "«", action: () => setPage(1),            disabled: page === 1         },
              { label: "‹", action: () => setPage(page - 1),     disabled: page === 1         },
              { label: "›", action: () => setPage(page + 1),     disabled: page >= totalPages  },
              { label: "»", action: () => setPage(totalPages),   disabled: page >= totalPages  },
            ].map(({ label, action, disabled }, i) => (
              /* border-border text-foreground */
              <button
                key={i}
                onClick={action}
                disabled={disabled}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-foreground text-sm font-medium transition-colors disabled:opacity-35 hover:bg-background"
              >
                {label}
              </button>
            ))}
            <span className="ml-2 text-xs text-muted">Page {page} of {totalPages || 1}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
