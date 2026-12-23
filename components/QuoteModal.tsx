"use client";

import { FormEvent, useEffect, useState } from "react";
import { categories, siteConfig } from "@/lib/site";

export default function QuoteModal({ open, onClose, preset }: { open: boolean; onClose: () => void; preset?: { product?: string; industry?: string } }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState(() => ({
    name: "",
    company: "",
    product: preset?.product || "",
    industry: preset?.industry || "",
    quantity: "",
    destination: "",
    requirements: "",
  }));

  useEffect(() => {
    if (open) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [open, onClose]);

  if (!open) return null;

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.product.trim()) next.product = "Please describe the product or material.";
    if (!form.industry.trim()) next.industry = "Please select an industry.";
    setErrors(next);
    if (Object.keys(next).length) return;
    if (!siteConfig.whatsappNumber) {
      setErrors({ contact: "WhatsApp contact details have not been configured yet. Please add the verified business number in the site configuration before using this form." });
      return;
    }

    const message = `Hello S.B Sourcing,\n\nI would like to request a quotation.\n\nFull Name: ${form.name}\nCompany: ${form.company || "Not provided"}\nProduct Required: ${form.product}\nIndustry: ${form.industry}\nQuantity: ${form.quantity || "Not provided"}\nDelivery City: ${form.destination || "Not provided"}\nSpecifications: ${form.requirements || "Not provided"}\n\nI look forward to your response.\n\nThank you.`;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  const field = (key: keyof typeof form, label: string, placeholder: string, required = false) => (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-800">{label}{required && " *"}</span>
      <input
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        placeholder={placeholder}
        className="h-10 w-full border border-slate-300 px-3 text-sm outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
      />
      {errors[key] && <span className="mt-1 block text-xs font-medium text-red-600">{errors[key]}</span>}
    </label>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/65 p-3 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="quote-title">
      <div className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-5 py-4 sm:px-7">
          <h2 id="quote-title" className="text-xl font-bold text-slate-950">Request a quote</h2>
          <button onClick={onClose} className="h-9 px-2 text-xs font-medium text-slate-700 hover:bg-slate-100" aria-label="Close quote form">Close</button>
        </div>
        <form onSubmit={submit} className="grid gap-4 px-5 py-5 sm:grid-cols-2 sm:px-7">
          {field("name", "Full Name", "Your full name", true)}
          {field("company", "Company Name", "Your company (optional)", false)}
          {field("product", "Product or Material Required", "What do you need?", true)}
          <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-800">Category *</span>
            <select value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="h-10 w-full border border-slate-300 px-3 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100">
              <option value="">Select a category</option>{categories.map(({ name }) => <option key={name}>{name}</option>)}
            </select>
            {errors.industry && <span className="mt-1 block text-xs font-medium text-red-600">{errors.industry}</span>}
          </label>
          {field("quantity", "Quantity (optional)", "Expected quantity")}
          {field("destination", "Delivery city (optional)", "City for delivery")}
          <label className="block sm:col-span-2"><span className="mb-2 block text-sm font-semibold text-slate-800">Specifications (optional)</span>
            <textarea value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} rows={4} placeholder="Specifications, dimensions or other product details..." className="w-full border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100" />
          </label>
          {errors.contact && <p role="alert" className="text-sm leading-6 text-red-700 sm:col-span-2">{errors.contact}</p>}
          <button type="submit" className="flex h-10 items-center justify-center bg-[#187b45] px-5 text-sm font-semibold text-white transition hover:bg-[#125d35] sm:col-span-2">Continue to WhatsApp</button>
        </form>
      </div>
    </div>
  );
}
