import PageHeader from "@/components/PageHeader";
import ProductBrowser from "@/components/ProductBrowser";
import { pageMetadata } from "@/lib/metadata";
import { products } from "@/lib/products";

export const metadata = pageMetadata({
  title: "All Products: Vehicles, Machinery, Furniture and Materials",
  description:
    "Search and filter products S.B Sourcing can supply, and enquire about any item directly on WhatsApp.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="All products"
        description="Search our listings and ask about any item on WhatsApp. If you do not see what you need, we can source it."
      />
      <section className="container-page pb-14 pt-6">
        <h2 className="sr-only">Product list</h2>
        <ProductBrowser products={products} />
      </section>
    </>
  );
}
