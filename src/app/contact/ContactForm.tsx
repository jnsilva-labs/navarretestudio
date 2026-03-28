"use client";

/**
 * ContactForm — Blueprint-styled contact form.
 *
 * Fields: Name, Email, Phone, Project Type (dropdown), Message, Budget Range.
 * All inputs use the blueprint visual language — thin borders, monospace
 * labels, brass accent on focus states.
 */

import { useState, type FormEvent } from "react";

const PROJECT_TYPES = [
  "New Residential",
  "Renovation & Expansion",
  "Commercial",
  "Planning & Consultation",
  "Other",
];

const BUDGET_RANGES = [
  "Under $250K",
  "$250K – $500K",
  "$500K – $1M",
  "$1M – $2.5M",
  "$2.5M+",
  "Not Sure Yet",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  budgetRange: string;
}

const labelClasses =
  "block text-figure text-text-muted mb-2 tracking-[0.15em]";

const inputStyles: React.CSSProperties = {
  width: "100%",
  padding: "0.875rem 1rem",
  backgroundColor: "transparent",
  border: "1px solid var(--blueprint-line)",
  color: "var(--text-main)",
  fontSize: "0.95rem",
  fontFamily: "var(--font-body)",
  outline: "none",
  transition: "border-color 0.3s ease",
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
    budgetRange: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Form submission would go here
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full min-h-[400px]"
        style={{
          border: "1px solid var(--blueprint-line)",
          padding: "4rem 2rem",
        }}
      >
        <div
          className="w-12 h-12 rounded-full mb-6 flex items-center justify-center"
          style={{ backgroundColor: "var(--accent)" }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--bg-dark)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3
          className="font-display uppercase text-center mb-3"
          style={{
            fontWeight: 700,
            fontSize: "clamp(1.25rem, 2vw, 1.75rem)",
            lineHeight: 1.1,
          }}
        >
          Message Received
        </h3>
        <p
          className="text-text-muted text-center"
          style={{ maxWidth: "320px", lineHeight: 1.6 }}
        >
          Thank you for reaching out. We&apos;ll review your project details and
          respond within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Form header */}
      <div
        className="pb-6 mb-2"
        style={{ borderBottom: "1px solid var(--blueprint-line)" }}
      >
        <p
          className="text-annotation text-accent"
          style={{ letterSpacing: "0.2em" }}
        >
          PROJECT INQUIRY
        </p>
      </div>

      {/* Name */}
      <div>
        <label htmlFor="contact-name" className={labelClasses}>
          NAME *
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Your full name"
          className="focus:border-accent"
          style={inputStyles}
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className={labelClasses}>
          EMAIL *
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          className="focus:border-accent"
          style={inputStyles}
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="contact-phone" className={labelClasses}>
          PHONE
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1 (555) 000-0000"
          className="focus:border-accent"
          style={inputStyles}
        />
      </div>

      {/* Project Type */}
      <div>
        <label htmlFor="contact-project-type" className={labelClasses}>
          PROJECT TYPE *
        </label>
        <select
          id="contact-project-type"
          name="projectType"
          required
          value={formData.projectType}
          onChange={handleChange}
          className="focus:border-accent cursor-pointer"
          style={{
            ...inputStyles,
            appearance: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B6B6B' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 1rem center",
          }}
        >
          <option value="" disabled>
            Select project type
          </option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className={labelClasses}>
          MESSAGE *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project — where it is, what you're imagining, and what matters most to you."
          className="focus:border-accent resize-none"
          style={inputStyles}
        />
      </div>

      {/* Budget Range */}
      <div>
        <label htmlFor="contact-budget" className={labelClasses}>
          BUDGET RANGE (OPTIONAL)
        </label>
        <select
          id="contact-budget"
          name="budgetRange"
          value={formData.budgetRange}
          onChange={handleChange}
          className="focus:border-accent cursor-pointer"
          style={{
            ...inputStyles,
            appearance: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B6B6B' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 1rem center",
          }}
        >
          <option value="">Select a range</option>
          {BUDGET_RANGES.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      {/* Submit */}
      <div className="pt-4">
        <button
          type="submit"
          className="group relative w-full cursor-pointer text-caption tracking-[0.2em] transition-all duration-500"
          style={{
            padding: "1.125rem 2rem",
            backgroundColor: "var(--bg-dark)",
            color: "var(--text-light)",
            border: "none",
            fontSize: "0.75rem",
          }}
        >
          <span className="relative z-10">Send Inquiry</span>
          {/* Hover fill effect */}
          <div
            className="absolute inset-0 w-0 group-hover:w-full transition-all duration-700"
            style={{
              backgroundColor: "var(--accent)",
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </button>
      </div>

      {/* Fine print */}
      <p
        className="text-figure text-text-muted text-center pt-2"
        style={{ letterSpacing: "0.1em", opacity: 0.6 }}
      >
        We typically respond within 48 hours.
      </p>
    </form>
  );
}
