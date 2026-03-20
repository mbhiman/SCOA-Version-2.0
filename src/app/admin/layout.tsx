import type { Metadata } from "next";
import AdminSidebar from "@/components/admin/admin-sidebar";
import AdminTopNav  from "@/components/admin/admin-topnav";

export const metadata: Metadata = {
  title: { default: "SCOA Admin", template: "%s | SCOA Admin" },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    /*
     * bg-background → background-color: var(--background)
     * Replaces: style={{ background: "var(--background)" }} (×2)
     */
    <div className="flex h-screen overflow-hidden bg-background">
      <AdminSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <AdminTopNav />
        <main className="flex-1 overflow-y-auto p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
