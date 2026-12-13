import type { Metadata } from "next";
export const metadata: Metadata = { title:"Services", description:"Explore Silicon Base Sourcing procurement, supplier identification and logistics coordination services." };
const items=[
["Global Sourcing","Helping clients identify products and suitable suppliers across international markets.","https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1400&q=85"],
["Procurement Coordination","Supporting clients throughout the procurement process according to their requirements.","https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85"],
["Supplier Identification","Researching potential suppliers based on product specifications, requirements and sourcing objectives.","https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"],
["Product Research","Helping clients explore available products, specifications and alternatives.","https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1400&q=85"],
["Logistics Coordination","Assisting with coordination of transportation and delivery arrangements.","https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85"],
["Specialised Procurement","Supporting sourcing requirements involving specialised equipment, materials and business supplies.","https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=85"],
] as const;
export default function ServicesPage(){
 return <><section className="bg-slate-950 px-5 py-20 text-white lg:px-8"><div className="mx-auto max-w-[1280px]"><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#69bd45]">Our services</p><h1 className="mt-4 text-5xl font-black">Sourcing Capabilities</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">From initial product research to procurement coordination, we provide structured support around your requirements.</p></div></section>
 <section className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-24"><div className="space-y-16">{items.map(([title,description,image],i)=><div key={title} className={`grid items-center gap-8 lg:grid-cols-2 ${i%2?"lg:[&>*:first-child]:order-2":""}`}><img src={image} alt={title} className="h-[360px] w-full object-cover"/><div className="lg:px-8"><p className="text-xs font-black tracking-[0.2em] text-green-700">0{i+1}</p><h2 className="mt-3 text-3xl font-black text-slate-950">{title}</h2><p className="mt-5 max-w-xl leading-8 text-slate-600">{description}</p></div></div>)}</div></section></>;
}
