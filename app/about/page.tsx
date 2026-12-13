import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
export const metadata: Metadata = { title:"About Us", description:"Learn about Silicon Base Sourcing and our approach to sourcing and procurement." };
export default function AboutPage() {
  return <>
    <section className="bg-slate-950 px-5 py-20 text-white lg:px-8"><div className="mx-auto max-w-[1280px]"><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#69bd45]">About us</p><h1 className="mt-4 max-w-3xl text-5xl font-black">Connecting Requirements to Opportunities</h1></div></section>
    <section className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
      <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-green-700">Who we are</p><h2 className="mt-4 text-4xl font-black text-slate-950">A practical sourcing partner</h2><p className="mt-6 leading-8 text-slate-600">Silicon Base Sourcing is a sourcing and procurement company committed to helping clients access products, materials, equipment and specialised supplies across different industries.</p><p className="mt-4 leading-8 text-slate-600">We focus on understanding client requirements and connecting them with suitable suppliers and procurement opportunities.</p></div>
      <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85" alt="Professional sourcing consultation" className="h-[440px] w-full object-cover"/>
    </section>
    <section className="bg-[#f4f7f5] py-20"><div className="mx-auto max-w-[1280px] px-5 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.22em] text-green-700">What we do</p><h2 className="mt-4 text-4xl font-black text-slate-950">Our capabilities</h2><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{["Product identification","Supplier research","Product specifications","Quotation coordination","Procurement","Logistics coordination"].map((item)=><div key={item} className="flex items-center gap-3 bg-white p-6 text-sm font-bold shadow-sm"><CheckCircle2 className="text-green-700" size={20}/>{item}</div>)}</div></div></section>
    <section className="mx-auto grid max-w-[1280px] gap-8 px-5 py-20 lg:grid-cols-2 lg:px-8"><div className="border-l-4 border-green-600 bg-slate-50 p-8"><p className="text-xs font-bold uppercase tracking-wider text-green-700">Our mission</p><p className="mt-4 text-xl font-bold leading-8 text-slate-950">To simplify sourcing and procurement by connecting client requirements with suitable suppliers and practical procurement solutions.</p></div><div className="border-l-4 border-slate-900 bg-slate-50 p-8"><p className="text-xs font-bold uppercase tracking-wider text-green-700">Our vision</p><p className="mt-4 text-xl font-bold leading-8 text-slate-950">To become a trusted sourcing and procurement partner for businesses and individuals across multiple industries.</p></div></section>
    <section className="bg-[#f4f7f5] py-16">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-green-700">Leadership</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">The people behind S.B Sourcing</h2>
        <div className="mt-8 grid border-y border-slate-300 sm:grid-cols-2">
          <article className="border-b border-slate-300 py-6 sm:border-b-0 sm:border-r sm:pr-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-green-800">Chief Executive Officer</p>
            <h3 className="mt-3 text-xl font-bold text-slate-950">Yasin Muhammad Yahaya</h3>
          </article>
          <article className="py-6 sm:pl-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-green-800">Chief Operating Officer</p>
            <h3 className="mt-3 text-xl font-bold text-slate-950">Yahaya Muhammad</h3>
          </article>
        </div>
      </div>
    </section>
    <section className="bg-[#101a18] py-20 text-white"><div className="mx-auto max-w-[1280px] px-5 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#69bd45]">Core values</p><h2 className="mt-4 text-4xl font-black">How we work</h2><div className="mt-10 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">{["Reliability","Transparency","Professionalism","Efficiency","Client satisfaction","Continuous growth"].map((item)=><div key={item} className="bg-[#101a18] px-6 py-8 text-lg font-bold">{item}</div>)}</div></div></section>
  </>;
}
