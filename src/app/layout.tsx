import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "@/styles/globals.css";

/* ── Font Setup ────────────────────────────────────────────────────────────
 *
 * Using next/font/google for:
 *   - Automatic font optimization (no layout shift, no external requests)
 *   - Self-hosted via Next.js CDN at build time
 *   - CSS variable injection onto <html>
 *
 * Poppins  → body text (--font-poppins → mapped to --font-body in @theme)
 * Open Sans → UI elements: buttons, labels, navbar (--font-open-sans → --font-ui)
 */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Flipkart SCOA — Supply Chain Operations Academy",
    template: "%s | Flipkart SCOA",
  },
  description:
    "Free training and certification in e-commerce logistics, warehousing, and delivery. Launch your career with Flipkart SCOA.",
  keywords: [
    "Flipkart",
    "SCOA",
    "supply chain",
    "logistics training",
    "warehouse jobs",
    "e-commerce",
    "free certification",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    /*
     * Font variables are injected onto <html> so that @theme inline can
     * reference var(--font-poppins) and var(--font-open-sans).
     * suppressHydrationWarning prevents React from complaining about the
     * .dark class that next-themes injects on the client before hydration.
     */
    <html
      lang="en"
      className={`${poppins.variable} ${openSans.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
