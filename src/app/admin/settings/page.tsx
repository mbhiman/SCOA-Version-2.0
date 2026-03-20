import type { Metadata } from "next";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Settings" };

const SECTIONS = [
  { title: "Registration", desc: "Control registration form behaviour.", rows: [
    { label: "OTP Expiry",               sub: "Minutes before OTP becomes invalid",        value: "5 minutes"  },
    { label: "Max Daily Registrations",  sub: "Cap per day across all courses",             value: "500"        },
  ]},
  { title: "Notifications", desc: "Automated communication settings.", rows: [
    { label: "Approval SMS",   sub: "Send SMS when registration is approved", value: "Enabled"  },
    { label: "Rejection SMS",  sub: "Send SMS when registration is rejected", value: "Enabled"  },
  ]},
  { title: "Admin Access", desc: "Session and security configuration.", rows: [
    { label: "Session Timeout", sub: "Auto-logout after inactivity",             value: "30 minutes" },
    { label: "2FA Required",    sub: "Require two-factor for all admin logins",  value: "Disabled"   },
  ]},
];

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        {/* text-foreground / text-muted replace inline style props */}
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm mt-1 text-muted">Platform-wide configuration and defaults.</p>
      </div>

      {SECTIONS.map((section) => (
        /* bg-card border-border replace style={{ background: "var(--card)", borderColor: "var(--border)" }} */
        <div key={section.title} className="rounded-xl border border-border bg-card">
          {/* border-b border-border replace style={{ borderColor: "var(--border)" }} */}
          <div className="px-6 py-4 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">{section.title}</h2>
            <p className="text-xs mt-0.5 text-muted">{section.desc}</p>
          </div>
          <div>
            {section.rows.map((row, i) => (
              /*
               * Row bottom border: conditional class replaces
               * style={{ borderBottom: i < x ? "1px solid var(--border)" : "none" }}
               */
              <div
                key={row.label}
                className={cn(
                  "flex items-center justify-between px-6 py-4",
                  i < section.rows.length - 1 && "border-b border-border"
                )}
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{row.label}</p>
                  <p className="text-xs mt-0.5 text-muted">{row.sub}</p>
                </div>
                {/*
                 * bg-background text-foreground border-border replace
                 * style={{ background: "var(--background)", color: "var(--foreground)", borderColor: "var(--border)" }}
                 */}
                <span className="text-xs font-semibold px-3 py-1 rounded-full border border-border bg-background text-foreground">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
