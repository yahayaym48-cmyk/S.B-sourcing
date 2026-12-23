import type { Metadata } from "next";
import ChinaGallery from "@/components/ChinaGallery";
import { chinaVisitPhotos } from "@/lib/site";

export const metadata: Metadata = {
  title: "On the ground in China",
  description: "On the ground in China with Silicon Base Sourcing.",
};

export default function ChinaPage() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-10 sm:py-12">
      <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
        On the ground in China
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
        Our team visits factories and reviews products in person as part of
        sourcing enquiries.
      </p>
      <div className="mt-7">
        <ChinaGallery photos={chinaVisitPhotos} />
      </div>
    </section>
  );
}
