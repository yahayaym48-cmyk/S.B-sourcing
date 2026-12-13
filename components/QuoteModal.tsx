"use client";

import { FormEvent, useEffect, useState } from "react";
import { X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function QuoteModal({ open, onClose, preset }: { open: boolean; onClose: () => void; preset?: { product?: string; industry?: string } }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: "", company: "", product: "", industry: "", quantity: "", destination: "", requirements: "" });

  useEffect(() => {
    if (open) setForm((current) => ({ ...current, product: preset?.product || current.product, industry: preset?.industry || current.industry }));
  }, [open, preset]);

  if (!open) return null;

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.product.trim()) next.product = "Please describe the product or material.";
    if (!form.industry.trim()) next.industry = "Please select an industry.";
    if (!form.quantity.trim()) next.quantity = "Please enter the required quantity.";
    if (!form.destination.trim()) next.destination = "Please enter the destination country/city.";
    setErrors(next);
    if (Object.keys(next).length) return;
    if (!siteConfig.whatsappNumber) {
      setErrors({ contact: "WhatsApp contact details have not been configured yet. Please add the verified business number in the site configuration before using this form." });
      return;
    }

    const message = `Hello S.B Sourcing,\n\nI would like to request a quotation.\n\nFull Name: ${form.name}\nCompany: ${form.company || "Not provided"}\nProduct Required: ${form.product}\nIndustry: ${form.industry}\nQuantity: ${form.quantity}\nDestination: ${form.destination}\nAdditional Requirements: ${form.requirements || "None"}\n\nI look forward to your response.\n\nThank you.`;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  const field = (key: keyof typeof form, label: string, placeholder: string, required = false) => (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-800">{label}{required && " *"}</span>
      <input
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        placeholder={placeholder}
        className="h-12 w-full rounded border border-slate-300 px-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
      />
      {errors[key] && <span className="mt-1 block text-xs font-medium text-red-600">{errors[key]}</span>}
    </label>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Request a quote">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between border-b bg-white px-6 py-5">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">Sourcing enquiry</p><h2 className="mt-1 text-2xl font-bold text-slate-950">Request a Quote</h2></div>
          <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100" aria-label="Close quote form"><X size={20} /></button>
        </div>
        <form onSubmit={submit} className="grid gap-5 px-6 py-6 sm:grid-cols-2">
          {field("name", "Full Name", "Your full name", true)}
          {field("company", "Company Name", "Your company (optional)", false)}
          {field("product", "Product or Material Required", "What do you need?", true)}
          <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-800">Industry / Category *</span>
            <select value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="h-12 w-full rounded border border-slate-300 px-4 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100">
              <option value="">Select category</option><option>Automotive</option><option>Building & Construction</option><option>Industrial & Engineering</option><option>Medical & Healthcare</option><option>General Procurement</option>
            </select>
            {errors.industry && <span className="mt-1 block text-xs font-medium text-red-600">{errors.industry}</span>}
          </label>
          {field("quantity", "Quantity Required", "Expected quantity", true)}
          {field("destination", "Destination Country / City", "Where should it be delivered?", true)}
          <label className="block sm:col-span-2"><span className="mb-2 block text-sm font-semibold text-slate-800">Additional Specifications or Requirements</span>
            <textarea value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} rows={4} placeholder="Specifications, dimensions, preferred brands, deadline or other details..." className="w-full rounded border border-slate-300 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100" />
          </label>
          {errors.contact && <p role="alert" className="text-sm leading-6 text-red-700 sm:col-span-2">{errors.contact}</p>}
          <button type="submit" className="flex h-12 items-center justify-center gap-3 rounded-sm bg-[#16864a] px-5 text-xs font-bold tracking-wide text-white transition hover:bg-[#116b3b] sm:col-span-2">CONTINUE TO WHATSAPP <ArrowRight size={16} /></button>
        </form>
      </div>
    </div>
  );
}
