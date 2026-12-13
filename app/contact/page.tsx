"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { useQuote } from "@/components/QuoteProvider";

export default function ContactPage(){
 const openQuote=useQuote();
 return <><section className="bg-slate-950 px-5 py-20 text-white lg:px-8"><div className="mx-auto max-w-[1280px]"><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#69bd45]">Contact us</p><h1 className="mt-4 text-5xl font-black">Start Your Sourcing Enquiry</h1></div></section>
 <section className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 lg:grid-cols-[.8fr_1.2fr] lg:px-8 lg:py-24"><div><h2 className="text-3xl font-black text-slate-950">Let’s discuss your requirements</h2><p className="mt-5 leading-8 text-slate-600">Share what you need and provide as much detail as possible. Our preferred contact channel is WhatsApp.</p><div className="mt-8 space-y-4">
 <div className="flex items-start gap-4 border-b pb-4"><Mail className="mt-1 text-green-700" size={17}/><div><p className="text-xs font-bold uppercase text-slate-400">Email</p><a href={`mailto:${siteConfig.email}`} className="mt-1 block font-semibold text-slate-800 hover:text-green-800">{siteConfig.email}</a></div></div>
 <div className="flex items-start gap-4 border-b pb-4"><Phone className="mt-1 text-green-700" size={17}/><div><p className="text-xs font-bold uppercase text-slate-400">Phone / WhatsApp</p><a href={`tel:+${siteConfig.whatsappNumber}`} className="mt-1 block font-semibold text-slate-800 hover:text-green-800">{siteConfig.phoneDisplay}</a></div></div>
 <div className="flex items-start gap-4 border-b pb-4"><MapPin className="mt-1 text-green-700" size={17}/><div><p className="text-xs font-bold uppercase text-slate-400">Address</p><p className="mt-1 font-semibold text-slate-800">{siteConfig.address}</p></div></div>
 </div></div>
 <div className="bg-[#f4f7f5] p-8 lg:p-12"><p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-green-800">Enquiries</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Tell us what you need</h2><p className="mt-5 leading-7 text-slate-600">Use the guided quote form to share your requirements. It prepares a message for WhatsApp, where you can review it before sending.</p><div className="mt-8 flex flex-wrap gap-3"><button onClick={()=>openQuote()} className="flex min-h-11 items-center gap-2 rounded-sm bg-[#16864a] px-5 text-xs font-bold tracking-wide text-white"><MessageCircle size={16}/> REQUEST A QUOTE</button><a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 border border-green-800 px-5 text-xs font-bold tracking-wide text-green-900 hover:bg-green-800 hover:text-white"><MessageCircle size={16}/> CHAT ON WHATSAPP</a></div></div></section></>;
}
