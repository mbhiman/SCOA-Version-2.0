import type { Metadata } from "next";
import Navbar from "@/components/ui/navbar";
import CourseBanner from "@/components/forms/course-banner";
import CourseRegistrationForm from "@/components/forms/course-registration-form";
import { supplyChainConfig } from "@/lib/form-config";

export const metadata: Metadata = {
  title: "Supply Chain Operations Training — Register",
  description: supplyChainConfig.description,
};

export default function SupplyChainPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16">
        <div className="container-page py-8 sm:py-10 max-w-4xl">
          <nav className="flex items-center gap-2 text-xs text-muted font-ui mb-6" aria-label="Breadcrumb">
            <a href="/" className="hover:text-primary transition-colors duration-150">Home</a>
            <span aria-hidden>/</span>
            <span className="text-foreground font-medium">{supplyChainConfig.shortName}</span>
          </nav>
          <CourseBanner config={supplyChainConfig} />
          <div className="mt-7 mb-5">
            <h2 className="text-foreground text-xl font-bold">Registration Form</h2>
            <p className="text-muted font-ui text-sm mt-1">
              Complete all sections below. Fields marked * are required.
            </p>
          </div>
          <CourseRegistrationForm config={supplyChainConfig} />
        </div>
      </div>
    </div>
  );
}
