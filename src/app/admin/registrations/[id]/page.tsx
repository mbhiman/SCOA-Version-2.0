import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  getRegistrationById,
  COURSE_LABELS,
  STATUS_CONFIG,
  COURSE_COLOR,
  formatDate,
  formatEducation,
  formatEmpStatus,
  MOCK_REGISTRATIONS,
} from "@/lib/mock-registrations";

export async function generateStaticParams() {
  return MOCK_REGISTRATIONS.map((r) => ({ id: r.id }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const reg = getRegistrationById(id);
  return { title: reg ? `${reg.firstName} ${reg.lastName} — ${id}` : "Not Found" };
}

/* ── Info block ─────────────────────────────────────────────────────────────
 * value? conditional: cn() replaces
 *   style={{ color: value ? "var(--foreground)" : "var(--muted)" }}
 * ─────────────────────────────────────────────────────────────────────────── */
function InfoBlock({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      {/* text-muted replaces style={{ color: "var(--muted)" }} */}
      <p className="text-[11px] font-semibold uppercase tracking-wider mb-1 text-muted">{label}</p>
      {/* cn(value ? "text-foreground" : "text-muted") replaces the conditional style prop */}
      <p className={cn("text-sm font-medium", value ? "text-foreground" : "text-muted")}>
        {value || "—"}
      </p>
    </div>
  );
}

/* ── Card section ───────────────────────────────────────────────────────────
 * bg-card border-border replace style={{ background: "var(--card)", borderColor: "var(--border)" }}
 * text-primary / text-foreground replace inline style props on icon and title
 * ─────────────────────────────────────────────────────────────────────────── */
function CardSection({
  title, icon, children,
}: {
  title: string; icon: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-border">
        {/* text-primary replaces style={{ color: "var(--primary)" }} */}
        <span className="text-primary">{icon}</span>
        {/* text-foreground replaces style={{ color: "var(--foreground)" }} */}
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

const IconPerson = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconPin    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>;
const IconGrad   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>;
const IconWork   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>;
const IconStar   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;

export default async function RegistrationDetailPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const reg = getRegistrationById(id);
  if (!reg) notFound();

  const sc = STATUS_CONFIG[reg.status];
  const cc = COURSE_COLOR[reg.course];

  const allIds = MOCK_REGISTRATIONS.map((r) => r.id);
  const idx    = allIds.indexOf(id);
  const prevId = idx > 0               ? allIds[idx - 1] : null;
  const nextId = idx < allIds.length-1 ? allIds[idx + 1] : null;

  return (
    <div className="max-w-5xl space-y-5">

      {/* ── Back + prev/next nav ─────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4">
        {/* text-muted replaces style={{ color: "var(--muted)" }} */}
        <Link href="/admin/registrations" className="flex items-center gap-1.5 text-sm font-medium text-muted transition-opacity hover:opacity-80">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
          </svg>
          Back to Registrations
        </Link>
        <div className="flex items-center gap-2">
          {/*
           * border-border text-muted replaces
           *   style={{ borderColor: "var(--border)", color: "var(--muted)" }}
           * hover:bg-background replaces hover:bg-[var(--background)]
           */}
          {prevId && (
            <Link href={`/admin/registrations/${prevId}`} className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border text-muted text-xs font-medium transition-colors hover:bg-background">
              ← Prev
            </Link>
          )}
          {nextId && (
            <Link href={`/admin/registrations/${nextId}`} className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border text-muted text-xs font-medium transition-colors hover:bg-background">
              Next →
            </Link>
          )}
        </div>
      </div>

      {/* ── Profile header card ───────────────────────────────────────── */}
      {/* bg-card border-border replaces style={{ background: "var(--card)", borderColor: "var(--border)" }} */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-start gap-5 flex-wrap">
          {/* bg-primary replaces style={{ background: "var(--primary)" }} */}
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white bg-primary shrink-0">
            {reg.firstName[0]}{reg.lastName[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-xl font-bold text-foreground">{reg.firstName} {reg.lastName}</h1>
                <p className="text-xs mt-0.5 font-mono text-muted">{reg.id}</p>
                <div className="flex flex-wrap items-center gap-3 mt-3">
                  {/* text-muted replaces style={{ color: "var(--muted)" }} (×3) */}
                  <span className="flex items-center gap-1.5 text-sm text-muted">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 012 4.18 2 2 0 014 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                    +91 {reg.mobile}
                  </span>
                  {reg.email && (
                    <span className="flex items-center gap-1.5 text-sm text-muted">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                      {reg.email}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5 text-sm text-muted">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    Applied {formatDate(reg.submittedAt)}
                  </span>
                </div>
              </div>
              {/* Status + course: data-driven colours — KEPT inline */}
              <div className="flex flex-col items-end gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold" style={{ color: sc.color, background: sc.bg }}>
                  {sc.label}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold" style={{ color: cc.color, background: cc.bg }}>
                  {COURSE_LABELS[reg.course]}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Status change actions */}
        {/* border-t border-border replaces style={{ borderColor: "var(--border)" }} */}
        <div className="mt-5 pt-4 border-t border-border flex flex-wrap gap-2">
          {/* text-muted replaces style={{ color: "var(--muted)" }} */}
          <p className="text-xs font-medium self-center mr-1 text-muted">Change status:</p>
          {(["approved", "rejected", "under-review", "waitlisted"] as const).map((s) => {
            const sc2      = STATUS_CONFIG[s];
            const isCurrent = reg.status === s;
            return (
              /*
               * Status button styling is split:
               *
               * NOT current: text-muted border-border (pure tokens → classes)
               * IS current:  sc2.color, sc2.bg, sc2.color (data-driven hex → inline)
               *
               * Only the isCurrent case needs inline style.
               * The non-current case is expressed entirely with classes.
               */
              <button
                key={s}
                disabled={isCurrent}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all disabled:opacity-100",
                  !isCurrent && "text-muted border-border hover:bg-background"
                )}
                style={isCurrent ? { color: sc2.color, background: sc2.bg, borderColor: sc2.color } : undefined}
              >
                {sc2.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Detail sections ───────────────────────────────────────────── */}
      <div className="grid md:grid-cols-2 gap-5">
        <CardSection title="Basic Details" icon={<IconPerson />}>
          <div className="grid grid-cols-2 gap-4">
            <InfoBlock label="Gender"        value={reg.gender}            />
            <InfoBlock label="Date of Birth" value={reg.dob}               />
            <InfoBlock label="Mobile"        value={`+91 ${reg.mobile}`}   />
            <InfoBlock label="Email"         value={reg.email || undefined} />
          </div>
        </CardSection>

        <CardSection title="Address Details" icon={<IconPin />}>
          <div className="grid grid-cols-2 gap-4">
            <InfoBlock label="State"          value={reg.state}                    />
            <InfoBlock label="District"       value={reg.district}                 />
            <InfoBlock label="Tehsil"         value={reg.tehsil || undefined}      />
            <InfoBlock label="City / Village" value={reg.cityVillage || undefined} />
            <div className="col-span-2">
              <InfoBlock label="Current Address" value={reg.currentAddress} />
            </div>
          </div>
        </CardSection>

        <CardSection title="Qualification Details" icon={<IconGrad />}>
          <div className="grid grid-cols-2 gap-4">
            <InfoBlock label="Highest Education" value={formatEducation(reg.educationLevel)} />
            <InfoBlock label="Completion Status" value={reg.completionStatus}                />
            <div className="col-span-2">
              <InfoBlock label="Institute Name" value={reg.instituteName || undefined} />
            </div>
          </div>
        </CardSection>

        <CardSection title="Other Information" icon={<IconWork />}>
          <div className="grid grid-cols-2 gap-4">
            <InfoBlock label="Employment Status"   value={formatEmpStatus(reg.employmentStatus)} />
            <InfoBlock label="Employment Type"     value={reg.employmentType}                    />
            <InfoBlock label="Worked at Flipkart"  value={reg.workedFlipkart === "yes" ? "Yes" : "No"} />
            <InfoBlock label="Interned at Flipkart" value={reg.internFlipkart === "yes" ? "Yes" : "No"} />
          </div>
        </CardSection>

        <div className="md:col-span-2">
          <CardSection title="Internship Preferences" icon={<IconStar />}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <InfoBlock label="Willing to Relocate" value={reg.relocate === "yes" ? "Yes" : "No"}          />
              <InfoBlock label="Offline Program"     value={reg.offlineAvailable === "yes" ? "Yes" : "No"}  />
              <InfoBlock label="OJT State"           value={reg.ojtState}                                    />
              <InfoBlock label="OJT District"        value={reg.ojtDistrict}                                 />
              <div className="col-span-2 md:col-span-4">
                <InfoBlock label="OJT Location (FC / Hub)" value={reg.ojtLocation} />
              </div>
            </div>
          </CardSection>
        </div>
      </div>

      {/* ── Admin actions footer ──────────────────────────────────────── */}
      {/* bg-card border-border replaces style={{ background: "var(--card)", borderColor: "var(--border)" }} */}
      <div className="rounded-xl border border-border bg-card p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-foreground">Admin Actions</p>
          <p className="text-xs mt-0.5 text-muted">Changes are logged in the audit trail</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {/*
           * border-border text-muted replace
           * style={{ borderColor: "var(--border)", color: "var(--muted)" }}
           */}
          <button className="px-4 py-2 rounded-lg text-sm font-semibold border border-border text-muted transition-colors hover:bg-background">
            📤 Export PDF
          </button>
          <button className="px-4 py-2 rounded-lg text-sm font-semibold border border-border text-muted transition-colors hover:bg-background">
            💬 Send SMS
          </button>
          {/*
           * Approve / Reject: semantic action colours (green/red).
           * These are NOT design tokens — they are semantic UI colours for
           * confirm/destructive actions. Using Tailwind's built-in palette:
           * #10b981 = emerald-500, #ef4444 = red-500
           * Replaces: style={{ background: "#10b981" }} / style={{ background: "#ef4444" }}
           */}
          <button className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-emerald-500 transition-opacity hover:opacity-90">
            ✅ Approve
          </button>
          <button className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-red-500 transition-opacity hover:opacity-90">
            ❌ Reject
          </button>
        </div>
      </div>

    </div>
  );
}
