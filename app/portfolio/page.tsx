import PageHeader from "@/components/PageHeader";
import PortfolioGallery from "@/components/PortfolioGallery";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Gallery: Vehicles, Machinery and Materials",
  description:
    "See factory visits, vehicles, forklifts, engines, furniture and container loading.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title="Our gallery"
        description="Factory visits, vehicles, machinery, furniture and goods being loaded."
      />
      <section className="container-page py-12">
        <PortfolioGallery />
      </section>
    </>
  );
}
