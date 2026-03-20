"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import { staggerContainer, fadeIn } from "@/lib/animations";
import type { CourseConfig } from "@/lib/form-config";
import {
  STATES,
  GENDER_OPTIONS,
  EDUCATION_OPTIONS,
  COMPLETION_STATUS_OPTIONS,
  EMPLOYMENT_STATUS_OPTIONS,
  EMPLOYMENT_TYPE_OPTIONS,
  OJT_LOCATIONS,
  YES_NO_OPTIONS,
  getDistrictsByState,
  getOjtStateLabel,
  getOjtDistrictLabel,
} from "@/lib/mock-data";

import Input           from "@/components/ui/input";
import Button          from "@/components/ui/button";
import FormSection     from "./form-section";
import SelectField     from "./select-field";
import TextareaField   from "./textarea-field";
import CheckboxField   from "./checkbox-field";

/* ── Form state ──────────────────────────────────────────────────────────── */
type FormData = {
  firstName: string; lastName: string; mobile: string; otp: string;
  email: string; password: string; confirmPassword: string;
  gender: string; dob: string;
  state: string; district: string; tehsil: string;
  cityVillage: string; currentAddress: string;
  educationLevel: string; completionStatus: string; instituteName: string;
  employmentStatus: string; employmentType: string;
  workedFlipkart: string; internFlipkart: string;
  relocate: string; offlineAvailable: string;
  ojtLocation: string; ojtState: string; ojtDistrict: string;
  termsAccepted: boolean; privacyAccepted: boolean; ageConfirmed: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const BLANK: FormData = {
  firstName: "", lastName: "", mobile: "", otp: "", email: "",
  password: "", confirmPassword: "", gender: "", dob: "",
  state: "", district: "", tehsil: "", cityVillage: "", currentAddress: "",
  educationLevel: "", completionStatus: "", instituteName: "",
  employmentStatus: "", employmentType: "",
  workedFlipkart: "", internFlipkart: "",
  relocate: "", offlineAvailable: "",
  ojtLocation: "", ojtState: "", ojtDistrict: "",
  termsAccepted: false, privacyAccepted: false, ageConfirmed: false,
};

/* ── Component ────────────────────────────────────────────────────────────── */
export default function CourseRegistrationForm({ config }: { config: CourseConfig }) {
  const [form,      setForm]      = useState<FormData>(BLANK);
  const [errors,    setErrors]    = useState<FormErrors>({});
  const [otpSent,   setOtpSent]   = useState(false);
  const [otpTimer,  setOtpTimer]  = useState(0);
  const [loading,   setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const mobileId = useId();

  /* Helper: update field + clear its error */
  const set = <K extends keyof FormData>(k: K, v: FormData[K]) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  /* Field label override helper */
  const lbl = (field: string, fallback: string) =>
    config.fieldOverrides?.[field]?.label ?? fallback;

  /* Dependent state → district */
  const onStateChange = (v: string) => { set("state", v); set("district", ""); };

  /* OJT location → auto-fill state & district */
  const onOjtChange = (v: string) => {
    set("ojtLocation", v);
    set("ojtState",    getOjtStateLabel(v));
    set("ojtDistrict", getOjtDistrictLabel(v));
  };

  /* OTP send (mock) */
  const sendOtp = () => {
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      setErrors((p) => ({ ...p, mobile: "Enter a valid 10-digit mobile number first" }));
      return;
    }
    setOtpSent(true);
    let t = 30;
    setOtpTimer(t);
    const interval = setInterval(() => {
      t -= 1;
      setOtpTimer(t);
      if (t === 0) clearInterval(interval);
    }, 1000);
    // TODO: await fetch("/api/otp/send", { method:"POST", body: JSON.stringify({ mobile: form.mobile }) })
  };

  /* Validation */
  const validate = (): FormErrors => {
    const e: FormErrors = {};
    const req = (k: keyof FormData, msg: string) => { e[k] = msg; };

    if (!form.firstName.trim())                     req("firstName", "First name is required");
    if (!form.lastName.trim())                      req("lastName",  "Last name is required");
    if (!/^[6-9]\d{9}$/.test(form.mobile))          req("mobile", "Enter a valid 10-digit mobile number");
    if (otpSent && !form.otp.trim())                req("otp", "Enter the OTP sent to your mobile");
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                                                    req("email", "Enter a valid email address");
    if (form.password.length < 8)                   req("password", "Password must be at least 8 characters");
    if (form.password !== form.confirmPassword)     req("confirmPassword", "Passwords do not match");
    if (!form.gender)                               req("gender", "Please select your gender");
    if (!form.dob)                                  req("dob", "Date of birth is required");
    if (!form.state)                                req("state", "Please select your state");
    if (!form.district)                             req("district", "Please select your district");
    if (!form.currentAddress.trim())                req("currentAddress", "Current address is required");
    if (!form.educationLevel)                       req("educationLevel", "Please select your qualification");
    if (!form.ojtLocation)                          req("ojtLocation", "Please select an OJT location");
    if (!form.termsAccepted)                        req("termsAccepted", "You must accept the Terms & Conditions");
    if (!form.privacyAccepted)                      req("privacyAccepted", "You must accept the Privacy Policy");
    if (!form.ageConfirmed)                         req("ageConfirmed", "Please confirm your age");
    return e;
  };

  /* Submit */
  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      document.querySelector("[data-field-error]")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setLoading(true);
    // TODO: replace with real API call
    // const res = await fetch(`/api/courses/${config.slug}/register`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ ...form, course: config.slug }),
    // });
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ── Success screen ──────────────────────────────────────────────────── */
  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="form-section items-center text-center py-14 gap-4"
      >
        <div className="flex-center w-16 h-16 rounded-full bg-secondary/15 text-4xl">
          🎉
        </div>
        <div>
          <h2 className="text-foreground text-xl font-bold mb-1">
            Application Submitted!
          </h2>
          <p className="text-muted font-ui text-sm max-w-sm mx-auto leading-relaxed">
            Thank you for applying to the <strong>{config.shortName}</strong>.
            Our team will call you on{" "}
            <span className="text-foreground font-semibold">+91 {form.mobile}</span>{" "}
            within 2–3 business days.
          </p>
        </div>
        <div className="mt-1 flex flex-col items-center gap-2">
          <span className="badge badge-secondary text-sm px-4 py-1.5">
            Application ID: SCOA-{config.slug.slice(0,2).toUpperCase()}-{Date.now().toString().slice(-6)}
          </span>
          <p className="text-muted text-xs font-ui">
            Save this ID for future reference
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          className="mt-2"
          onClick={() => { setSubmitted(false); setForm(BLANK); setErrors({}); setOtpSent(false); }}
        >
          Submit another application
        </Button>
      </motion.div>
    );
  }

  const s = config.enabledSections;

  /* ── Form ────────────────────────────────────────────────────────────── */
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-5"
    >

      {/* ── 1. Basic Details ─────────────────────────────────────────── */}
      {s.basicDetails && (
        <FormSection
          step={1}
          title="Basic Details"
          subtitle="Personal information and login credentials"
        >
          <div className="form-grid">
            {/* First Name */}
            <div data-field-error={errors.firstName ? "1" : undefined}>
              <Input
                label="First Name *"
                placeholder="Enter first name"
                value={form.firstName}
                onChange={(e) => set("firstName", e.target.value)}
                error={errors.firstName}
              />
            </div>

            {/* Last Name */}
            <div data-field-error={errors.lastName ? "1" : undefined}>
              <Input
                label="Last Name *"
                placeholder="Enter last name"
                value={form.lastName}
                onChange={(e) => set("lastName", e.target.value)}
                error={errors.lastName}
              />
            </div>

            {/* Mobile + OTP — spans full row */}
            <div className="form-grid-full">
              {/* Mobile number with +91 prefix */}
              <div className="flex flex-col gap-1.5 mb-3">
                <label htmlFor={mobileId} className="form-label">
                  Mobile Number *
                </label>
                <div className="otp-row">
                  <div className="flex flex-1">
                    <span className="flex-center shrink-0 px-3 border-y-[1.5px] border-l-[1.5px]
                                     border-border bg-background rounded-l-[0.625rem]
                                     text-muted font-ui text-sm select-none">
                      +91
                    </span>
                    <input
                      id={mobileId}
                      type="tel"
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      value={form.mobile}
                      onChange={(e) => set("mobile", e.target.value.replace(/\D/g, ""))}
                      className="input-field !rounded-l-none !border-l-0 flex-1 min-w-0"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={sendOtp}
                    disabled={otpTimer > 0}
                    className="btn-primary !px-4 !py-[0.71rem] !text-sm whitespace-nowrap shrink-0
                               disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {otpTimer > 0 ? `Resend (${otpTimer}s)` : otpSent ? "Resend OTP" : "Get OTP"}
                  </button>
                </div>
                {errors.mobile && <p className="form-error">{errors.mobile}</p>}
              </div>

              {/* OTP input — slides in after "Get OTP" is clicked */}
              <AnimatePresence>
                {otpSent && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: "auto", marginTop: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <Input
                      label="Enter OTP *"
                      placeholder="6-digit OTP"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={form.otp}
                      onChange={(e) => set("otp", e.target.value.replace(/\D/g, ""))}
                      error={errors.otp}
                    />
                    <p className="text-xs text-secondary font-ui mt-1.5 flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      OTP sent to +91 {form.mobile}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Email */}
            <Input
              label="Email Address"
              placeholder="you@example.com"
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              error={errors.email}
            />
            <div /> {/* grid spacer */}

            {/* Password */}
            <div data-field-error={errors.password ? "1" : undefined}>
              <Input
                label="Password *"
                placeholder="Minimum 8 characters"
                type="password"
                value={form.password}
                onChange={(e) => set("password", e.target.value)}
                error={errors.password}
              />
            </div>

            {/* Confirm Password */}
            <div data-field-error={errors.confirmPassword ? "1" : undefined}>
              <Input
                label="Confirm Password *"
                placeholder="Re-enter password"
                type="password"
                value={form.confirmPassword}
                onChange={(e) => set("confirmPassword", e.target.value)}
                error={errors.confirmPassword}
              />
            </div>

            {/* Gender */}
            <SelectField
              label="Gender *"
              options={GENDER_OPTIONS}
              placeholder="Select gender"
              value={form.gender}
              onChange={(e) => set("gender", e.target.value)}
              error={errors.gender}
            />

            {/* Date of Birth */}
            <div data-field-error={errors.dob ? "1" : undefined}>
              <Input
                label="Date of Birth *"
                type="date"
                max={new Date(Date.now() - 18 * 365.25 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]}
                value={form.dob}
                onChange={(e) => set("dob", e.target.value)}
                error={errors.dob}
              />
            </div>
          </div>
        </FormSection>
      )}

      {/* ── 2. Address Details ───────────────────────────────────────── */}
      {s.addressDetails && (
        <FormSection
          step={2}
          title="Address Details"
          subtitle="Your current residential address"
        >
          <div className="form-grid">
            {/* State */}
            <SelectField
              label="State *"
              options={STATES}
              placeholder="Select state"
              value={form.state}
              onChange={(e) => onStateChange(e.target.value)}
              error={errors.state}
            />

            {/* District — dependent on State */}
            <SelectField
              label="District *"
              options={getDistrictsByState(form.state)}
              placeholder={form.state ? "Select district" : "Select state first"}
              value={form.district}
              onChange={(e) => set("district", e.target.value)}
              error={errors.district}
              disabled={!form.state}
              hint={!form.state ? "Select a state to unlock districts" : undefined}
            />

            {/* Tehsil */}
            <Input
              label="Tehsil / Subdivision"
              placeholder="Enter tehsil or subdivision"
              value={form.tehsil}
              onChange={(e) => set("tehsil", e.target.value)}
            />

            {/* City/Village */}
            <Input
              label="City / Village"
              placeholder="Enter city or village name"
              value={form.cityVillage}
              onChange={(e) => set("cityVillage", e.target.value)}
            />

            {/* Address textarea — full width */}
            <div className="form-grid-full" data-field-error={errors.currentAddress ? "1" : undefined}>
              <TextareaField
                label="Current Address *"
                placeholder="House number, street name, landmark…"
                rows={3}
                value={form.currentAddress}
                onChange={(e) => set("currentAddress", e.target.value)}
                error={errors.currentAddress}
              />
            </div>
          </div>
        </FormSection>
      )}

      {/* ── 3. Qualification Details ─────────────────────────────────── */}
      {s.qualificationDetails && (
        <FormSection
          step={3}
          title="Qualification Details"
          subtitle="Your highest educational background"
        >
          <div className="form-grid">
            <SelectField
              label={`${lbl("educationLevel", "Highest Education Qualification")} *`}
              options={EDUCATION_OPTIONS}
              placeholder="Select qualification"
              value={form.educationLevel}
              onChange={(e) => set("educationLevel", e.target.value)}
              error={errors.educationLevel}
            />

            <SelectField
              label="Completion Status"
              options={COMPLETION_STATUS_OPTIONS}
              placeholder="Select status"
              value={form.completionStatus}
              onChange={(e) => set("completionStatus", e.target.value)}
            />

            <div className="form-grid-full">
              <Input
                label="Institute Name"
                placeholder="Name of school / college / university"
                value={form.instituteName}
                onChange={(e) => set("instituteName", e.target.value)}
              />
            </div>
          </div>
        </FormSection>
      )}

      {/* ── 4. Other Information ─────────────────────────────────────── */}
      {s.otherInfo && (
        <FormSection
          step={4}
          title="Other Information"
          subtitle="Current employment and past Flipkart experience"
        >
          <div className="form-grid">
            <SelectField
              label="Current Employment Status"
              options={EMPLOYMENT_STATUS_OPTIONS}
              placeholder="Select status"
              value={form.employmentStatus}
              onChange={(e) => set("employmentStatus", e.target.value)}
            />
            <SelectField
              label="Employment Type"
              options={EMPLOYMENT_TYPE_OPTIONS}
              placeholder="Select type"
              value={form.employmentType}
              onChange={(e) => set("employmentType", e.target.value)}
            />
            <SelectField
              label="Have you worked with Flipkart before?"
              options={YES_NO_OPTIONS}
              placeholder="Select"
              value={form.workedFlipkart}
              onChange={(e) => set("workedFlipkart", e.target.value)}
            />
            <SelectField
              label="Have you done an internship with Flipkart?"
              options={YES_NO_OPTIONS}
              placeholder="Select"
              value={form.internFlipkart}
              onChange={(e) => set("internFlipkart", e.target.value)}
            />
          </div>
        </FormSection>
      )}

      {/* ── 5. Internship Preferences ────────────────────────────────── */}
      {s.internshipPreferences && (
        <FormSection
          step={5}
          title="Internship Preferences"
          subtitle="OJT location and availability"
        >
          <div className="form-grid">
            <SelectField
              label={lbl("relocate", "Willing to Relocate?")}
              options={YES_NO_OPTIONS}
              placeholder="Select"
              value={form.relocate}
              onChange={(e) => set("relocate", e.target.value)}
            />
            <SelectField
              label="Available for Offline Program?"
              options={YES_NO_OPTIONS}
              placeholder="Select"
              value={form.offlineAvailable}
              onChange={(e) => set("offlineAvailable", e.target.value)}
            />

            {/* OJT Location — full width */}
            <div className="form-grid-full" data-field-error={errors.ojtLocation ? "1" : undefined}>
              <SelectField
                label={`${lbl("ojtLocation", "Select OJT Location")} *`}
                options={OJT_LOCATIONS}
                placeholder="Select a Flipkart Fulfillment Centre / Hub"
                value={form.ojtLocation}
                onChange={(e) => onOjtChange(e.target.value)}
                error={errors.ojtLocation}
                hint="Select a location to auto-fill the state and district below"
              />
            </div>

            {/* Auto-filled OJT State */}
            <div>
              <Input
                label="OJT State (auto-filled)"
                value={form.ojtState}
                readOnly
                placeholder="Auto-filled after selecting location"
                className="opacity-70 cursor-not-allowed"
              />
            </div>

            {/* Auto-filled OJT District */}
            <div>
              <Input
                label="OJT District (auto-filled)"
                value={form.ojtDistrict}
                readOnly
                placeholder="Auto-filled after selecting location"
                className="opacity-70 cursor-not-allowed"
              />
            </div>
          </div>
        </FormSection>
      )}

      {/* ── 6. Terms & Consent ───────────────────────────────────────── */}
      {s.termsConsent && (
        <FormSection
          step={6}
          title="Terms & Consent"
          subtitle="Please read and accept the following to proceed"
        >
          <div className="flex flex-col gap-1">
            <CheckboxField
              id="terms"
              checked={form.termsAccepted}
              onChange={(e) => set("termsAccepted", e.target.checked)}
              error={errors.termsAccepted}
              label={
                <span>
                  I have read and agree to the{" "}
                  <a href="#" className="text-primary hover:underline font-medium">
                    Terms & Conditions
                  </a>{" "}
                  of the Flipkart SCOA program *
                </span>
              }
            />
            <CheckboxField
              id="privacy"
              checked={form.privacyAccepted}
              onChange={(e) => set("privacyAccepted", e.target.checked)}
              error={errors.privacyAccepted}
              label={
                <span>
                  I consent to Flipkart collecting and processing my data as described in the{" "}
                  <a href="#" className="text-primary hover:underline font-medium">
                    Privacy Policy
                  </a>
                  {" "}*
                </span>
              }
            />
            <CheckboxField
              id="age"
              checked={form.ageConfirmed}
              onChange={(e) => set("ageConfirmed", e.target.checked)}
              error={errors.ageConfirmed}
              label="I confirm that I am 18 years of age or older *"
            />
          </div>

          {/* Disclaimer note */}
          <p className="text-muted text-xs font-ui leading-relaxed pt-2 border-t border-border mt-2">
            By submitting this form you agree that Flipkart may contact you via
            phone or WhatsApp regarding your application. Your data will be used
            solely for SCOA program purposes.
          </p>
        </FormSection>
      )}

      {/* ── Submit button ─────────────────────────────────────────────── */}
      <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <Button
          variant="primary"
          size="lg"
          loading={loading}
          onClick={handleSubmit}
          className="w-full sm:w-auto sm:min-w-[200px]"
        >
          {loading ? "Submitting…" : "Submit Application"}
        </Button>
        <p className="text-muted text-xs font-ui">
          * Required fields · Your data is encrypted and secure
        </p>
      </motion.div>
    </motion.div>
  );
}
