/**
 * form-config.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Central configuration for every course registration form.
 *
 * HOW THE SYSTEM WORKS:
 *   1. Each course exports a CourseConfig object (defined below).
 *   2. The CourseRegistrationForm component reads config and renders accordingly.
 *   3. The CourseBanner reads config for the hero section.
 *   4. Page files are tiny — they just import a config and render two components.
 *
 * HOW TO ADD A NEW COURSE:
 *   1. Copy one config block below, change its values.
 *   2. Export it (e.g. `export const pwdConfig: CourseConfig = {...}`)
 *   3. Create app/courses/pwd/page.tsx — import config, render CourseRegistrationForm.
 *   4. Done. No new component code needed.
 *
 * HOW TO CONNECT AN API:
 *   In course-registration-form.tsx, find the comment "// TODO: replace with real API"
 *   and replace the setTimeout mock with your fetch/axios call.
 *   The form data shape (FormData type) maps directly to the API payload.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type CourseHighlight = {
  icon:  string;  // emoji
  text:  string;
  color?: string; // optional: "primary" | "secondary" | "accent" (uses badge variants)
};

export type FieldOverride = {
  label?:       string;
  placeholder?: string;
  required?:    boolean;
  hidden?:      boolean;
};

export type CourseConfig = {
  /** Unique slug — used in URLs, application IDs, and API calls */
  slug: string;
  /** Short name shown in breadcrumb and page tab */
  shortName: string;
  /** Full title in hero banner */
  title: string;
  /** Marketing subtitle in hero banner */
  description: string;
  /** Bullet highlights rendered as pills in the hero */
  highlights: CourseHighlight[];
  /** Duration string */
  duration: string;
  /** Colour variant for the hero gradient: "primary" | "secondary" | "accent" */
  bannerVariant?: "primary" | "secondary" | "accent";
  /** Toggle individual form sections on/off */
  enabledSections: {
    basicDetails:          boolean;
    addressDetails:        boolean;
    qualificationDetails:  boolean;
    otherInfo:             boolean;
    internshipPreferences: boolean;
    termsConsent:          boolean;
  };
  /**
   * Per-field label/placeholder overrides.
   * Keys match field names in the FormData type inside course-registration-form.tsx.
   */
  fieldOverrides?: Partial<Record<string, FieldOverride>>;
};

// ────────────────────────────────────────────────────────────────────────────
// WAREHOUSE TRAINING PROGRAM
// ────────────────────────────────────────────────────────────────────────────
export const warehouseConfig: CourseConfig = {
  slug:          "warehouse",
  shortName:     "Warehouse Training",
  title:         "Warehouse Training Program",
  description:
    "Hands-on warehouse operations training covering inventory management, " +
    "safety protocols, order processing, and logistics systems — fully paid from day one.",
  highlights: [
    { icon: "💰", text: "Paid On-Job Training"              },
    { icon: "🏅", text: "Industry-recognised Certification" },
    { icon: "📦", text: "Flipkart Fulfillment Centre"       },
    { icon: "🚀", text: "Direct Placement Support"          },
  ],
  duration:       "6 days classroom + 45 days paid OJT",
  bannerVariant:  "primary",
  enabledSections: {
    basicDetails:          true,
    addressDetails:        true,
    qualificationDetails:  true,
    otherInfo:             true,
    internshipPreferences: true,
    termsConsent:          true,
  },
  fieldOverrides: {
    ojtLocation: { label: "Preferred OJT Warehouse (Flipkart FC)" },
  },
};

// ────────────────────────────────────────────────────────────────────────────
// DATA ENTRY PROGRAM
// ────────────────────────────────────────────────────────────────────────────
export const dataEntryConfig: CourseConfig = {
  slug:          "data-entry",
  shortName:     "Data Entry Program",
  title:         "Data Entry Operator Program",
  description:
    "Master ERP systems, MS Excel, and data accuracy workflows used across " +
    "Flipkart's supply chain operations. Earn a stipend while you learn.",
  highlights: [
    { icon: "💻", text: "ERP & Excel Training"              },
    { icon: "💰", text: "Paid On-Job Training"              },
    { icon: "🏅", text: "Industry-recognised Certification" },
    { icon: "📊", text: "Data Operations Career Track"      },
  ],
  duration:       "6 days classroom + 45 days paid OJT",
  bannerVariant:  "secondary",
  enabledSections: {
    basicDetails:          true,
    addressDetails:        true,
    qualificationDetails:  true,
    otherInfo:             true,
    internshipPreferences: true,
    termsConsent:          true,
  },
  fieldOverrides: {
    ojtLocation:    { label: "Preferred OJT Office / Centre" },
    educationLevel: { label: "Highest Education (min. Class 12 preferred)" },
  },
};

// ────────────────────────────────────────────────────────────────────────────
// SUPPLY CHAIN PROGRAM
// ────────────────────────────────────────────────────────────────────────────
export const supplyChainConfig: CourseConfig = {
  slug:          "supply-chain",
  shortName:     "Supply Chain Program",
  title:         "Supply Chain Operations Training",
  description:
    "Industry-recognised certification that will enhance your employability " +
    "and open doors to exciting career opportunities in the supply chain industry.",
  highlights: [
    { icon: "💰", text: "Paid On-Job Training"              },
    { icon: "🏅", text: "Industry-recognised Certification" },
    { icon: "🔗", text: "End-to-End Supply Chain"           },
    { icon: "🌐", text: "Pan-India Opportunities"           },
  ],
  duration:       "6 days classroom + 45 days paid OJT",
  bannerVariant:  "accent",
  enabledSections: {
    basicDetails:          true,
    addressDetails:        true,
    qualificationDetails:  true,
    otherInfo:             true,
    internshipPreferences: true,
    termsConsent:          true,
  },
  fieldOverrides: {
    relocate:    { label: "Are you willing to relocate for placement?" },
    ojtLocation: { label: "Preferred OJT Location (Flipkart FC / Hub)" },
  },
};
