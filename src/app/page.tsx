import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/ui/navbar";

export const metadata: Metadata = { title: "Flipkart SCOA — Home" };

const courses = [
  {
    href:        "/courses/warehouse",
    icon:        "📦",
    color:       "bg-primary/10 text-primary",
    title:       "Warehouse Training Program",
    desc:        "Inventory management, safety protocols, and logistics operations at Flipkart FCs.",
    highlights:  ["Paid OJT", "45 Days", "Certification"],
  },
  {
    href:        "/courses/data-entry",
    icon:        "💻",
    color:       "bg-secondary/10 text-secondary",
    title:       "Data Entry Operator Program",
    desc:        "Master ERP systems, MS Excel, and data workflows used across supply chain ops.",
    highlights:  ["Paid OJT", "45 Days", "Certification"],
  },
  {
    href:        "/courses/supply-chain",
    icon:        "🔗",
    color:       "bg-accent/10 text-accent",
    title:       "Supply Chain Operations",
    desc:        "End-to-end supply chain training for career opportunities across India.",
    highlights:  ["Paid OJT", "45 Days", "Certification"],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="badge badge-primary uppercase mt-20 mb-4">
            Free Certification Program
          </span>
          <h1 className="text-foreground text-4xl md:text-5xl font-bold leading-tight mt-4 mb-4">
            Launch Your Career in<br />
            <span className="text-primary">Supply Chain</span>
          </h1>
          <p className="text-muted text-lg font-ui leading-relaxed max-w-2xl mx-auto mb-8">
            Flipkart SCOA provides free, industry-recognised training and paid on-the-job
            experience across warehousing, logistics, and data operations.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {[
              { icon: "🎓", text: "Free Certification"    },
              { icon: "💰", text: "Paid OJT Stipend"      },
              { icon: "🏙️", text: "51+ Cities"            },
              { icon: "👥", text: "10,000+ Trained"        },
            ].map((h) => (
              <span key={h.text}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                           border border-border bg-card text-foreground font-ui text-sm">
                {h.icon} {h.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Course Cards ──────────────────────────────────────────────── */}
      <section className="container-page pb-16">
        <h2 className="text-foreground text-2xl font-bold text-center mb-2">
          Choose Your Program
        </h2>
        <p className="text-muted text-center font-ui text-sm mb-8">
          All programs are free. Select the one that fits your career goal.
        </p>
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {courses.map((c) => (
            <Link key={c.href} href={c.href} className="stat-card group cursor-pointer no-underline">
              <div className={`flex-center w-12 h-12 rounded-xl text-2xl ${c.color} mb-1`}>
                {c.icon}
              </div>
              <div>
                <h3 className="text-foreground font-semibold text-base leading-snug group-hover:text-primary transition-colors">
                  {c.title}
                </h3>
                <p className="text-muted text-sm font-ui leading-relaxed mt-1">{c.desc}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {c.highlights.map((h) => (
                  <span key={h} className="badge badge-muted">{h}</span>
                ))}
              </div>
              <span className="font-ui text-primary text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                Register Now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/></svg>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
