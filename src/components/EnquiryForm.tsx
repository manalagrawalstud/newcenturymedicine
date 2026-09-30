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
      <div className="rounded-2xl border border-herb-200 bg-herb-50 p-6 text-herb-800">
        <p className="font-semibold">Enquiry sent</p>
        <p className="mt-1 text-sm">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {productName && <input type="hidden" name="product" value={productName} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required placeholder="Your full name" />
        <Field label="Phone" name="phone" type="tel" placeholder="Phone or WhatsApp number" />
      </div>
      <Field label="Email" name="email" type="email" required placeholder="you@example.com" />
      {productName && (
        <Field label="Product" name="product_label" defaultValue={productName} readOnly />
      )}
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-herb-800">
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
          className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm text-herb-900 outline-none focus:border-herb-400 focus:ring-2 focus:ring-herb-200"
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          type="checkbox"
          id="enquiry-consent"
          name="consent"
          required
          className="mt-1 h-4 w-4 rounded border-sand text-herb-600 focus:ring-herb-400"
        />
        <label htmlFor="enquiry-consent" className="text-xs leading-relaxed text-herb-700">
          I agree that New Century Medicine may use my information to respond to this enquiry.
        </label>
      </div>

      <p className="text-xs text-herb-600 bg-herb-50/70 p-3 rounded-xl border border-herb-200/50">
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

      {status === "error" && <p className="text-sm text-red-600">{message}</p>}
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
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-herb-800">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm text-herb-900 outline-none focus:border-herb-400 focus:ring-2 focus:ring-herb-200 read-only:bg-cream"
        {...rest}
      />
    </div>
  );
}
