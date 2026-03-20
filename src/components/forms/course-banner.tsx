import type { CourseConfig } from "@/lib/form-config";

interface CourseBannerProps {
  config: CourseConfig;
}

/**
 * CourseBanner
 * Hero section at the top of each course registration page.
 * Uses form-banner utility — gradient references CSS vars so dark mode works.
 *
 * Pattern borrowed from admin UI's card-header style but extended
 * into a full-bleed branded panel with highlights and stats.
 */
export default function CourseBanner({ config }: CourseBannerProps) {
  return (
    <div className="form-banner">
      {/* Decorative background circle */}
      <div
        className="absolute -top-16 -right-16 w-72 h-72 rounded-full opacity-[0.08] pointer-events-none"
        style={{ background: "white" }}
      />
      <div
        className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: "white", transform: "translateY(30%)" }}
      />

      <div className="relative z-10">
        {/* Registration open pill */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                         bg-white/20 text-white font-ui text-xs font-semibold
                         tracking-wide uppercase mb-4 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
          Registration Open
        </span>

        {/* Title */}
        <h1 className="text-white text-2xl sm:text-[1.75rem] font-bold leading-tight mb-2">
          {config.title}
        </h1>

        {/* Description */}
        <p className="text-white/80 font-ui text-sm sm:text-[0.9375rem] leading-relaxed mb-5 max-w-2xl">
          {config.description}
        </p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 mb-5">
          {config.highlights.map((h) => (
            <span
              key={h.text}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                         bg-white/15 text-white font-ui text-xs font-semibold
                         backdrop-blur-sm border border-white/20"
            >
              <span className="text-sm leading-none">{h.icon}</span>
              {h.text}
            </span>
          ))}
        </div>

        {/* Duration + free badge row */}
        <div className="flex items-center flex-wrap gap-4">
          <div className="flex items-center gap-2 text-white/75 font-ui text-xs">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {config.duration}
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full
                           bg-green-400/20 text-green-200 font-ui text-xs font-bold border border-green-400/30">
            ✓ 100% Free Program
          </span>
        </div>
      </div>
    </div>
  );
}
