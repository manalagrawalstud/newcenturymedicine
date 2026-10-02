"use client";

import { useState } from "react";
import { company } from "@/lib/company";

type Status = "idle" | "submitting" | "success" | "error";

export default function EnquiryForm({ productName }: { productName?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setMessage("Thank you — your enquiry has been received. We will get back to you soon.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        "Sorry, something went wrong. Please reach us directly on WhatsApp or email instead."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-herb-200 bg-herb-50 p-6 text-herb-800 dark:border-herb-800 dark:bg-herb-950/70 dark:text-herb-200">
        <p className="font-semibold text-herbal-teal dark:text-herbal-mint">Enquiry sent</p>
        <p className="mt-1 text-sm">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {productName && <input type="hidden" name="product" value={productName} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" name="name" required placeholder="e.g. Dr. Rajesh Kumar / Amit Sharma" />
        <Field label="Phone / WhatsApp" name="phone" type="tel" required placeholder="10-digit mobile number" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email Address" name="email" type="email" required placeholder="you@example.com" />
        <Field label="City & State" name="city" required placeholder="e.g. Indore, Madhya Pradesh" />
      </div>

      <div>
        <label htmlFor="enquiry-role" className="mb-1.5 block text-sm font-medium text-herb-800 dark:text-herb-200">
          I am enquiring as:
        </label>
        <select
          id="enquiry-role"
          name="role"
          className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm text-herb-900 outline-none focus:border-herb-400 focus:ring-2 focus:ring-herb-200 dark:border-herb-800/80 dark:bg-black/30 dark:text-white dark:focus:border-herbal-mint"
        >
          <option value="Homeopathic Practitioner">Homeopathic Doctor / Clinic</option>
          <option value="Retailer / Medical Store">Retail Chemist / Medical Store</option>
          <option value="Distributor">Regional Stockist / Distributor</option>
          <option value="Consumer">Individual Consumer / Patient</option>
          <option value="Other">Other Business</option>
        </select>
      </div>

      {productName && (
        <Field label="Product" name="product_label" defaultValue={productName} readOnly />
      )}
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-herb-800 dark:text-herb-200">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder={
            productName
              ? `I'd like more information about ${productName}.`
              : "How can we help you?"
          }
          className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm text-herb-900 outline-none focus:border-herb-400 focus:ring-2 focus:ring-herb-200 dark:border-herb-800/80 dark:bg-black/30 dark:text-white dark:placeholder-herb-500 dark:focus:border-herbal-mint dark:focus:ring-herbal-mint/30"
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          type="checkbox"
          id="enquiry-consent"
          name="consent"
          required
          className="mt-1 h-4 w-4 rounded border-sand text-herb-600 focus:ring-herb-400 dark:border-herb-800 dark:bg-black/30 dark:text-herbal-teal"
        />
        <label htmlFor="enquiry-consent" className="text-xs leading-relaxed text-herb-700 dark:text-herb-300">
          I agree that New Century Medicine may use my information to respond to this enquiry.
        </label>
      </div>

      <p className="text-xs text-herb-600 bg-herb-50/70 p-3 rounded-xl border border-herb-200/50 dark:bg-herb-950/40 dark:border-herb-800/50 dark:text-herb-300">
        Carefully formulated homeopathic products, manufactured under GMP quality standards. Please use under the guidance of a registered practitioner.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "submitting"} className="btn-primary disabled:opacity-60">
          {status === "submitting" ? "Sending…" : "Send enquiry"}
        </button>
        <a
          href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
            productName ? `Hi, I'm interested in ${productName}.` : "Hi, I have an enquiry."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          Or chat on WhatsApp
        </a>
      </div>

      {status === "error" && <p className="text-sm text-red-500 dark:text-red-400">{message}</p>}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  ...rest
}: {
  label: string;
  name: string;
  type?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-herb-800 dark:text-herb-200">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm text-herb-900 outline-none focus:border-herb-400 focus:ring-2 focus:ring-herb-200 read-only:bg-cream dark:border-herb-800/80 dark:bg-black/30 dark:text-white dark:placeholder-herb-500 dark:focus:border-herbal-mint dark:focus:ring-herbal-mint/30 dark:read-only:bg-herb-950/50"
        {...rest}
      />
    </div>
  );
}
