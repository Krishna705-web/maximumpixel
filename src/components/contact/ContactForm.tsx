"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, AlertCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const PROJECT_TYPES = [
  "Video Production",
  "Video Editing",
  "Complete Shoot + Edit",
  "Creative Direction",
  "Product / Lifestyle Photography",
  "Monthly Package",
] as const;

const BUDGET_SUGGESTIONS = [
  "Prefer to discuss",
  "₹1,000 – ₹3,500",
  "₹3,500 – ₹8,500",
  "₹8,500 – ₹18,000",
  "₹18,000 – ₹35,000",
  "₹35,000+",
] as const;

const QUICK_PRESETS = [
  {
    id: "reel-shoot-edit",
    label: "Shoot + Edit · Starts ₹3,000+",
    projectType: "Complete Shoot + Edit",
    budgetRange: "₹3,500 – ₹8,500",
    note: "Interested in Complete Shoot + Edit (1 reel starts ₹3,000+; multi-reel bundles ₹7,000–₹14,500). Target deliverables & shoot date: ",
  },
  {
    id: "edit-only",
    label: "Editing Only · Starts ₹1,000+",
    projectType: "Video Editing",
    budgetRange: "₹1,000 – ₹3,500",
    note: "Looking for Video Editing Only (starts ₹1,000–₹3,000+ per reel or bundle). Category (Wedding / Decor / Cafe / Fashion) & clip count: ",
  },
  {
    id: "location-shoot",
    label: "Location Shoot · Starts ₹2,500+",
    projectType: "Video Production",
    budgetRange: "₹3,500 – ₹8,500",
    note: "Interested in On-Location Video Shoot (2h ₹2,500 · Half-day ₹4,500 · Full-day ₹8,000–₹9,000). Jaipur location & date: ",
  },
  {
    id: "monthly-retainer",
    label: "Monthly Plan · Starts ₹8,500+",
    projectType: "Monthly Package",
    budgetRange: "₹8,500 – ₹18,000",
    note: "Interested in a flexible Monthly Content Retainer (starts ₹8,500–₹24,000+/mo). Monthly reel target & brand details: ",
  },
  {
    id: "wedding-planner",
    label: "Wedding / Planner Reels · ₹1,200+",
    projectType: "Complete Shoot + Edit",
    budgetRange: "₹3,500 – ₹8,500",
    note: "Looking for Wedding House or Event Planner reels (Decor / Entry / Funny / Emotional). Shoot + Edit or Edit Only & dates: ",
  },
];

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: "Complete Shoot + Edit",
    expectedDate: "",
    budgetRange: "Prefer to discuss",
    message: "",
    hp: "",
  });

  const [lockedEstimate, setLockedEstimate] = useState<string | null>(null);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const srv = params.get("service");
    const project = params.get("project");
    const budget = params.get("budget");
    const estimate = params.get("estimate");

    if (budget) {
      setFormData((prev) => ({ ...prev, budgetRange: budget }));
    }

    if (srv) {
      const matched = PROJECT_TYPES.find(
        (type) =>
          type.toLowerCase().includes(srv.toLowerCase()) ||
          srv.toLowerCase().includes(type.toLowerCase())
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, projectType: matched }));
      }
    }

    if (estimate) {
      setLockedEstimate(estimate);
      setFormData((prev) =>
        prev.message
          ? prev
          : {
              ...prev,
              message: `Selected Package / Estimate: ${estimate}\n\nBrief details & preferred dates: `,
            }
      );
    } else if (project) {
      setFormData((prev) =>
        prev.message
          ? prev
          : {
              ...prev,
              message: `I would like to discuss a project similar to "${project}".`,
            }
      );
    }
  }, []);

  const applyPreset = (preset: (typeof QUICK_PRESETS)[number]) => {
    setActivePresetId(preset.id);
    setLockedEstimate(null);
    setFormData((prev) => ({
      ...prev,
      projectType: preset.projectType,
      budgetRange: preset.budgetRange,
      message: preset.note,
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");

    if (!formData.name.trim()) {
      setStatus("error");
      setFeedback("Please enter your full name.");
      return;
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (formData.phone.trim() && formData.phone.trim().length < 7) {
      setStatus("error");
      setFeedback("Please enter a valid phone or WhatsApp number.");
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setStatus("error");
      setFeedback("Please share a brief description of your project (at least 10 characters).");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setFeedback(
          data.message ||
            "Your inquiry has been received. Our team will review your brief and reply shortly."
        );
        setLockedEstimate(null);
        setActivePresetId(null);
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          projectType: "Complete Shoot + Edit",
          expectedDate: "",
          budgetRange: "Prefer to discuss",
          message: "",
          hp: "",
        });
      } else {
        setStatus("error");
        setFeedback(data.error || "Unable to send your inquiry right now. Please try again.");
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting. You can also reach us directly via WhatsApp or email."
      );
    }
  };

  const inputClasses =
    "w-full px-4 py-3 bg-[#FFFFFF] border border-[#D8D9E6] rounded-[2px] text-sm text-[#0A1936] placeholder-[#555873]/70 focus:outline-none focus:border-[#0A1936] transition-colors";
  const labelClasses =
    "block text-[11px] font-medium uppercase tracking-[0.14em] text-[#555873] mb-2";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot field */}
      <input
        type="text"
        name="hp"
        value={formData.hp}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {/* Locked Estimate Banner (when arriving from Services / Pricing) */}
      {lockedEstimate && (
        <div className="p-4 bg-[#0A1936] text-[#F7F7FA] border border-[#F58C1F] rounded-[2px] flex items-start justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
              Selected Package / Estimate
            </p>
            <p className="text-xs sm:text-sm text-[#D8D9E6] leading-relaxed">
              {lockedEstimate}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLockedEstimate(null)}
            aria-label="Dismiss estimate banner"
            className="p-1 text-[#969AB8] hover:text-[#F58C1F] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Quick Scope Presets */}
      <div className="space-y-2.5 pb-4 border-b border-[#D8D9E6]">
        <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555873]">
          Quick Scope Presets (Optional · 1-Click Fill)
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_PRESETS.map((preset) => {
            const active = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.1em] rounded-[2px] border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0A1936] text-[#F58C1F] border-[#0A1936]"
                    : "bg-[#EDEDF5] text-[#0A1936] border-[#D8D9E6] hover:border-[#0A1936]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="p-4 border border-[#0A1936] bg-[#FFFFFF] text-[#0A1936] rounded-[2px] flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#F58C1F] shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed">{feedback}</p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="p-4 border border-[#9B2C2C] bg-[#FFF5F5] text-[#742A2A] rounded-[2px] flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed">{feedback}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-company" className={labelClasses}>
            Business or Brand Name
          </label>
          <input
            id="contact-company"
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Brand, cafe or company"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-email" className={labelClasses}>
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@brand.com"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className={labelClasses}>
            Phone / WhatsApp Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="contact-type" className={labelClasses}>
            Project Type *
          </label>
          <select
            id="contact-type"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            className={inputClasses}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-date" className={labelClasses}>
            Expected Date
          </label>
          <input
            id="contact-date"
            type="text"
            name="expectedDate"
            value={formData.expectedDate}
            onChange={handleChange}
            placeholder="e.g. Early Dec 2026"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-budget" className={labelClasses}>
            Target Budget (INR ₹ or Flexible)
          </label>
          <input
            id="contact-budget"
            type="text"
            name="budgetRange"
            list="budget-suggestions"
            value={formData.budgetRange}
            onChange={handleChange}
            placeholder="Type your budget e.g. ₹10,000 or Flexible"
            className={inputClasses}
          />
          <datalist id="budget-suggestions">
            {BUDGET_SUGGESTIONS.map((range) => (
              <option key={range} value={range} />
            ))}
          </datalist>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClasses}>
          Project Description *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Share what you are looking to shoot or edit, deliverables needed, location in Jaipur, or reference links..."
          className={`${inputClasses} resize-y`}
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#555873]">
          Protected against automated spam. See our{" "}
          <a href="/privacy-policy" className="underline hover:text-[#0A1936]">
            Privacy Policy
          </a>
          .
        </p>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "loading"}
          isLoading={status === "loading"}
        >
          <Send className="w-4 h-4 mr-2" />
          <span>{status === "loading" ? "Sending..." : "Submit Project Brief"}</span>
        </Button>
      </div>
    </form>
  );
};
