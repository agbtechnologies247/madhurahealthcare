import { getProducts, getCategories } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { ProductCatalog } from "@/components/product-catalog";

export const metadata = {
  title: "Products & Equipment | Madhura Health Care",
  description: "Browse our catalog of premium CPAP, BiPAP, Oxygen Concentrators, and hospital beds available for rent or purchase.",
};

export default async function ProductsPage() {
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <main className="flex min-h-screen flex-col items-center pb-24 bg-slate-50/50">
      {/* Header Section */}
      <section className="w-full bg-slate-900 py-16 md:py-24 border-b">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Badge variant="outline" className="mb-4 text-blue-300 border-blue-400/30 bg-blue-900/30">Our Catalog</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
            Medical Equipment
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            High-quality medical and respiratory care equipment for hospital and home care, available for sale and long-term rental.
          </p>
        </div>
      </section>

      {/* Interactive Catalog */}
      <section className="w-full py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <ProductCatalog initialProducts={products} categories={categories} />
        </div>
      </section>
    </main>
  );
}
