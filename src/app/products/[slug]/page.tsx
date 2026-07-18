import { getProduct, getProducts, getCategories, getCategoryBySlug } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product-gallery";
import { ProductTabs } from "@/components/product-tabs";
import { ProductCatalog } from "@/components/product-catalog";

export async function generateStaticParams() {
  const products = await getProducts();
  const categories = await getCategories();
  
  const productParams = products.map((product) => ({ slug: product.slug.current }));
  const categoryParams = categories.map((category) => ({ slug: category.slug }));
  
  return [...productParams, ...categoryParams];
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);
  if (product) {
    return {
      title: `${product.name} | Madhura Health Care`,
      description: product.shortDescription,
    };
  }
  
  const category = await getCategoryBySlug(params.slug);
  if (category) {
    return {
      title: `${category.title} | Madhura Health Care`,
      description: category.description,
    };
  }

  return { title: "Not Found" };
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);
  const category = await getCategoryBySlug(params.slug);

  if (!product && !category) {
    notFound();
  }

  // Render Category Catalog View
  if (category && !product) {
    const products = await getProducts();
    const categories = await getCategories();
    return (
      <main className="flex min-h-screen flex-col items-center pb-24 bg-slate-50/50">
        <section className="w-full bg-slate-900 py-16 md:py-24 border-b">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <Badge variant="outline" className="mb-4 text-blue-300 border-blue-400/30 bg-blue-900/30">{category.title}</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
              {category.title}
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {category.description}
            </p>
          </div>
        </section>

        <section className="w-full py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <ProductCatalog initialProducts={products} categories={categories} initialCategoryId={category._id} />
          </div>
        </section>
      </main>
    );
  }

  // Render Single Product View
  return (
    <main className="flex min-h-screen flex-col items-center pb-24">
      {/* Breadcrumb / Top Bar */}
      <div className="w-full bg-slate-50 border-b py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-sm text-slate-500">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="hover:text-blue-600">Products</Link>
            <span className="mx-2">/</span>
            {product?.category && (
              <>
                <Link href={`/products/${product.category.slug}`} className="hover:text-blue-600">{product.category.title}</Link>
                <span className="mx-2">/</span>
              </>
            )}
            <span className="text-slate-900">{product?.name}</span>
          </div>
        </div>
      </div>

      <section className="w-full py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Image Gallery */}
            <div className="w-full">
              <ProductGallery images={product?.images || []} productName={product?.name || "Product"} />
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors">
                  {product?.category?.title}
                </Badge>
                {product?.brand && (
                  <Badge variant="outline" className="text-slate-600 border-slate-200">
                    {product.brand}
                  </Badge>
                )}
                {product?.isAvailableForRent && (
                  <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">
                    Available for Rent
                  </Badge>
                )}
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-slate-900 mb-6 leading-tight">
                {product?.name}
              </h1>
              
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                {product?.shortDescription}
              </p>

              {/* Advanced Tabs */}
              {product && (
                <div className="mb-10 w-full flex-1">
                  <ProductTabs product={product} />
                </div>
              )}

              {/* Actions */}
              <div className="mt-auto pt-8 border-t border-slate-100 flex flex-col sm:flex-row gap-4 sticky bottom-0 bg-white/80 backdrop-blur-md p-4 -mx-4 sm:mx-0 sm:p-0 sm:bg-transparent sm:static z-20">
                <Button size="lg" className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-xl text-base h-14 shadow-lg shadow-green-600/20 group">
                  <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                  WhatsApp Inquiry
                </Button>
                <Button size="lg" variant="outline" className="flex-1 rounded-xl text-base h-14 border-slate-300 hover:bg-slate-50 text-slate-700">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  Call Now
                </Button>
                <Button size="lg" variant="ghost" className="hidden lg:flex w-14 h-14 rounded-xl text-slate-500 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 shrink-0" title="Download Brochure">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
