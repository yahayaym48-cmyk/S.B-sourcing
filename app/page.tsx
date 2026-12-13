"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries, services } from "@/lib/site";
import { useQuote } from "@/components/QuoteProvider";

export default function Home() {
  const openQuote = useQuote();
  return (
    <>
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0" style={{ backgroundImage:"url('https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1800&q=88')", backgroundSize:"cover", backgroundPosition:"center" }} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,22,.94)_0%,rgba(10,25,22,.78)_52%,rgba(10,25,22,.28)_100%)]" />
        <div className="relative mx-auto w-full max-w-[1380px] px-5 py-24 lg:px-10">
          <div className="max-w-[960px]">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8acb69]">International sourcing & procurement</p>
            <h1 className="text-[clamp(2rem,6vw,5rem)] font-bold leading-[1.02] tracking-[-0.045em] text-white max-sm:text-[8.5vw]">SOURCE. SECURE.<br/><span className="text-[#78c451]">DELIVER. GROW.</span></h1>
            <p className="mt-6 text-lg font-medium text-white sm:text-xl">Connecting your requirements to the right suppliers.</p>
            <p className="mt-4 max-w-[610px] text-[15px] leading-7 text-slate-200">From product identification to procurement coordination, Silicon Base Sourcing helps businesses and individuals source the products, materials and equipment they need.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => openQuote()} className="h-12 rounded-sm bg-[#16864a] px-6 text-xs font-bold tracking-[0.04em] text-white transition hover:bg-[#116b3b]">REQUEST A QUOTE</button>
              <Link href="/services" className="flex h-12 items-center justify-center border border-white/50 px-6 text-xs font-bold tracking-[0.04em] text-white transition hover:bg-white hover:text-slate-950">EXPLORE OUR SERVICES</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1380px] items-center gap-14 px-5 py-20 lg:grid-cols-[0.92fr_1.08fr] lg:px-10 lg:py-24">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-green-800">About S.B Sourcing</p>
          <h2 className="mt-4 max-w-xl text-3xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-[42px]">Your sourcing and procurement partner</h2>
          <p className="mt-6 leading-7 text-slate-600">Finding suitable products and suppliers can be challenging. We help clients clarify requirements, research supplier options, evaluate product information and coordinate procurement.</p>
          <p className="mt-4 leading-7 text-slate-600">From building materials and automotive products to industrial equipment, healthcare supplies and specialised goods, our work starts with what each client needs.</p>
          <Link href="/about" className="mt-7 inline-flex items-center gap-2 border-b border-green-700 pb-1 text-xs font-bold tracking-wide text-green-800">DISCOVER OUR COMPANY <ArrowRight size={15}/></Link>
        </div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85" alt="International logistics containers and warehouse operations" className="h-[390px] w-full object-cover sm:h-[440px]" />
          <p className="mt-3 text-xs tracking-wide text-slate-500">Sourcing and procurement coordination, shaped around your requirements.</p>
        </div>
      </section>

      <section className="bg-[#f4f7f5] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
          <div className="flex items-end justify-between gap-6"><div><p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-green-800">What we do</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-[42px]">Core sourcing services</h2></div><Link href="/services" className="hidden border-b border-green-700 pb-1 text-xs font-bold tracking-wide text-green-800 sm:block">VIEW ALL SERVICES</Link></div>
          <div className="mt-9 grid border-y border-slate-300 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => <div key={service.title} className="min-h-[190px] border-b border-slate-300 bg-transparent p-7 transition-colors hover:bg-white md:odd:border-r md:even:border-r-0 lg:border-r lg:nth-[3n]:border-r-0"><p className="text-[11px] font-semibold tracking-[0.12em] text-green-800">0{index + 1}</p><h3 className="mt-5 text-base font-bold text-slate-950">{service.title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">{service.description}</p></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-20 lg:px-10 lg:py-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-green-800">Industries</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-[42px]">Sourcing across sectors</h2>
        <div className="mt-9 grid gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-5">
          {industries.map((industry) => <Link key={industry.slug} href={`/industries#${industry.slug}`} className="group border-b border-slate-300 pb-5"><div className="h-44 overflow-hidden"><img src={industry.image} alt={industry.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></div><div className="pt-4"><h3 className="text-sm font-bold text-slate-950">{industry.name}</h3><p className="mt-2 text-xs leading-5 text-slate-600">{industry.description}</p><span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold tracking-wide text-green-800">VIEW SECTOR <ArrowRight size={13}/></span></div></Link>)}
        </div>
      </section>

      <section className="bg-[#12201b] py-20 text-white lg:py-24"><div className="mx-auto grid max-w-[1380px] gap-10 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-10"><div><p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8acb69]">Why S.B Sourcing</p><h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-[42px]">Sourcing made simpler.<br/>Procurement made smarter.</h2></div><div className="grid gap-x-8 sm:grid-cols-2">{["Client-focused sourcing","Multiple product categories","Supplier identification","Requirement-based procurement","International sourcing opportunities","Procurement coordination","Clear communication"].map((item)=><div key={item} className="flex items-start gap-3 border-b border-white/15 py-4"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-[#8acb69]"/><span className="text-sm leading-6 text-slate-100">{item}</span></div>)}</div></div></section>

      <section className="mx-auto max-w-[1280px] px-5 py-20 lg:px-8 lg:py-24"><p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-green-700">How it works</p><h2 className="mt-3 text-center text-3xl font-black text-slate-950 sm:text-4xl">A Clear, Coordinated Process</h2><div className="mt-12 grid gap-8 md:grid-cols-5">{[["01","Submit Requirements","Tell us what product, equipment or material you need."],["02","Supplier Identification","We identify potential suppliers based on your requirements."],["03","Product Evaluation","Relevant specifications and quotations are reviewed."],["04","Procurement","Procurement is coordinated according to agreed requirements."],["05","Delivery Coordination","Delivery and logistics arrangements are coordinated."]].map(([number,title,text],i)=><div key={number} className="relative"><div className="grid h-12 w-12 place-items-center rounded-full border-2 border-green-600 bg-white text-sm font-black text-green-700">{number}</div>{i<4 && <div className="absolute left-12 top-6 hidden h-px w-[calc(100%-3rem)] bg-slate-300 md:block"/>}<h3 className="mt-5 text-sm font-bold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>)}</div></section>

      <section className="bg-[#eaf3ed]"><div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-5 py-14 sm:flex-row sm:items-center lg:px-8"><div><h2 className="text-3xl font-black text-slate-950">Ready to Source What You Need?</h2><p className="mt-3 text-slate-600">Tell us what you’re looking for. Let S.B Sourcing help you explore the right procurement options.</p></div><button onClick={() => openQuote()} className="h-11 shrink-0 rounded-sm bg-[#16864a] px-6 text-xs font-bold tracking-wide text-white hover:bg-[#116b3b]">REQUEST A QUOTE</button></div></section>
    </>
  );
}
