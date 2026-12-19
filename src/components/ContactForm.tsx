"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
  ShieldCheck,
} from "lucide-react";
import { SERVICES_LIST } from "@/data/services";

const SERVICE_OPTIONS = [
  ...SERVICES_LIST.map((s) => s.title),
  "Dedicated Engineering Team / Other",
];

const BUDGET_OPTIONS = [
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000+",
  "To Be Determined After Discovery",
];

const TIMELINE_OPTIONS = [
  "Immediate (Within 2–4 weeks)",
  "Short-term (1–3 months)",
  "Medium-term (3–6 months)",
  "Long-term / Ongoing Partnership",
  "Flexible / Exploratory",
];

interface FormValues {
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  companyName: string;
  country: string;
  serviceRequired: string;
  estimatedBudget: string;
  projectTimeline: string;
  projectDescription: string;
  website: string; // honeypot
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const startedAtRef = useRef<number>(Date.now());

  const [values, setValues] = useState<FormValues>({
    fullName: "",
    businessEmail: "",
    phoneNumber: "",
    companyName: "",
    country: "",
    serviceRequired: SERVICE_OPTIONS[0],
    estimatedBudget: BUDGET_OPTIONS[1],
    projectTimeline: TIMELINE_OPTIONS[1],
    projectDescription: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    const paramService = searchParams.get("service");
    if (paramService) {
      const matched = SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === paramService.toLowerCase()
      );
      setValues((prev) => ({
        ...prev,
        serviceRequired: matched ?? paramService,
      }));
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateClient = (): boolean => {
    const errors: Record<string, string> = {};
    if (values.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.businessEmail.trim())) {
      errors.businessEmail = "Please enter a valid business email.";
    }
    if (values.phoneNumber.trim().length < 6) {
      errors.phoneNumber = "Please enter a valid phone number.";
    }
    if (values.companyName.trim().length < 1) {
      errors.companyName = "Please enter your company name.";
    }
    if (values.country.trim().length < 2) {
      errors.country = "Please enter your country.";
    }
    if (values.projectDescription.trim().length < 20) {
      errors.projectDescription =
        "Please describe your project in at least 20 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formStartedAt: startedAtRef.current,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error || "Unable to submit inquiry. Please check your details."
        );
        return;
      }

      setSubmittedResult({
        referenceId: data.referenceId,
        message: data.message,
      });
      setValues({
        fullName: "",
        businessEmail: "",
        phoneNumber: "",
        companyName: "",
        country: "",
        serviceRequired: SERVICE_OPTIONS[0],
        estimatedBudget: BUDGET_OPTIONS[1],
        projectTimeline: TIMELINE_OPTIONS[1],
        projectDescription: "",
        website: "",
      });
      startedAtRef.current = Date.now();
    } catch {
      setServerError(
        "A network error occurred while submitting your inquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedResult) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-[#087BEF]/30 bg-white p-8 sm:p-10 shadow-lg space-y-5"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#087BEF]/10 text-[#087BEF]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF8500]">
            Inquiry Confirmed
          </p>
          <h3 className="font-display text-2xl font-bold text-[#071B5E]">
            Thank You — Your Project Inquiry Has Been Received
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            {submittedResult.message}
          </p>
        </div>
        <div className="rounded-2xl bg-[#F5F7FC] p-4 border border-slate-200/80 text-sm">
          <span className="text-slate-500">Inquiry Reference ID: </span>
          <strong className="font-mono text-[#071B5E]">
            {submittedResult.referenceId}
          </strong>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedResult(null)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#071B5E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#087BEF]"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  const inputBase =
    "mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F5F7FC]/60 px-4 py-3 text-sm text-[#06112F] placeholder:text-slate-400 transition focus:border-[#087BEF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087BEF]/20";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-6"
    >
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-bold text-[#071B5E]">
          Project Consultation Form
        </h2>
        <p className="text-sm text-slate-500">
          Share your goals and technical context. All inquiries are kept
          confidential.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071B5E]"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="e.g., Arjun Sundaram"
            value={values.fullName}
            onChange={handleChange}
            className={inputBase}
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071B5E]"
          >
            Business Email *
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            placeholder="you@company.com"
            value={values.businessEmail}
            onChange={handleChange}
            className={inputBase}
          />
          {fieldErrors.businessEmail && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.businessEmail}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phoneNumber"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071B5E]"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            required
            placeholder="+1 555 019 2834"
            value={values.phoneNumber}
            onChange={handleChange}
            className={inputBase}
          />
          {fieldErrors.phoneNumber && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.phoneNumber}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071B5E]"
          >
            Company Name *
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            placeholder="Organization or Startup Name"
            value={values.companyName}
            onChange={handleChange}
            className={inputBase}
          />
          {fieldErrors.companyName && (
            <p className="mt-1 text-xs text-red-600">
              {fieldErrors.companyName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="country"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071B5E]"
          >
            Country *
          </label>
          <input
            id="country"
            name="country"
            type="text"
            required
            placeholder="e.g., United States, Singapore, India, UK"
            value={values.country}
            onChange={handleChange}
            className={inputBase}
          />
          {fieldErrors.country && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.country}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="serviceRequired"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071B5E]"
          >
            Service Required *
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            value={values.serviceRequired}
            onChange={handleChange}
            className={inputBase}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
            {!SERVICE_OPTIONS.includes(values.serviceRequired) && (
              <option value={values.serviceRequired}>
                {values.serviceRequired}
              </option>
            )}
          </select>
        </div>

        <div>
          <label
            htmlFor="estimatedBudget"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071B5E]"
          >
            Estimated Budget *
          </label>
          <select
            id="estimatedBudget"
            name="estimatedBudget"
            value={values.estimatedBudget}
            onChange={handleChange}
            className={inputBase}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="projectTimeline"
            className="block text-xs font-semibold uppercase tracking-wider text-[#071B5E]"
          >
            Project Timeline *
          </label>
          <select
            id="projectTimeline"
            name="projectTimeline"
            value={values.projectTimeline}
            onChange={handleChange}
            className={inputBase}
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="projectDescription"
          className="block text-xs font-semibold uppercase tracking-wider text-[#071B5E]"
        >
          Project Description *
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={5}
          required
          placeholder="Describe your objectives, key features, integrations, or operational challenges you want to solve..."
          value={values.projectDescription}
          onChange={handleChange}
          className={inputBase}
        />
        {fieldErrors.projectDescription && (
          <p className="mt-1 text-xs text-red-600">
            {fieldErrors.projectDescription}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-[#087BEF]" />
          <span>Protected by validation &amp; automated spam filtering.</span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#3730A3] hover:bg-[#312E81] px-7 py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Inquiry...
            </>
          ) : (
            <>
              Submit Project Inquiry
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
