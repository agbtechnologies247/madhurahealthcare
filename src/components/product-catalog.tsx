"use client";

import { useState, useMemo } from "react";
import { Product, ProductCategory } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import Image from "next/image";

export function ProductCatalog({ 
  initialProducts, 
  categories,
  initialCategoryId
}: { 
  initialProducts: Product[], 
  categories: ProductCategory[],
  initialCategoryId?: string
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(
    initialCategoryId ? new Set([initialCategoryId]) : new Set()
  );
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [rentOnly, setRentOnly] = useState(false);

  // Extract unique brands
  const brands = useMemo(() => {
    const brandSet = new Set<string>();
    initialProducts.forEach(p => {
      if (p.brand) brandSet.add(p.brand);
    });
    return Array.from(brandSet).sort();
  }, [initialProducts]);

  const toggleCategory = (categoryId: string) => {
    const newSet = new Set(selectedCategories);
    if (newSet.has(categoryId)) newSet.delete(categoryId);
    else newSet.add(categoryId);
    setSelectedCategories(newSet);
  };

  const toggleBrand = (brand: string) => {
    const newSet = new Set(selectedBrands);
    if (newSet.has(brand)) newSet.delete(brand);
    else newSet.add(brand);
    setSelectedBrands(newSet);
  };

  const filteredProducts = useMemo(() => {
    return initialProducts.filter(product => {
      // Search
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) && !product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      // Category Filter
      if (selectedCategories.size > 0 && !selectedCategories.has(product.category._id)) {
        return false;
      }
      // Brand Filter
      if (selectedBrands.size > 0 && (!product.brand || !selectedBrands.has(product.brand))) {
        return false;
      }
      // Rent Filter
      if (rentOnly && !product.isAvailableForRent) {
        return false;
      }
      return true;
    });
  }, [initialProducts, searchQuery, selectedCategories, selectedBrands, rentOnly]);

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full">
      {/* Sidebar Filters */}
      <aside className="w-full lg:w-72 shrink-0 space-y-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-4 text-lg border-b pb-3">Filters</h3>
          
          {/* Categories */}
          <div className="mb-6">
            <h4 className="font-semibold text-slate-700 mb-3 text-sm uppercase tracking-wider">Categories</h4>
            <div className="space-y-2">
              {categories.map(cat => (
                <label key={cat._id} onClick={() => toggleCategory(cat._id)} className="flex items-center space-x-3 cursor-pointer group">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedCategories.has(cat._id) ? 'bg-blue-600 border-blue-600' : 'border-slate-300 group-hover:border-blue-500'}`}>
                    {selectedCategories.has(cat._id) && <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
                  </div>
                  <span className="text-slate-600 group-hover:text-slate-900 text-sm">{cat.title}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Brands */}
          {brands.length > 0 && (
            <div className="mb-6">
              <h4 className="font-semibold text-slate-700 mb-3 text-sm uppercase tracking-wider">Brands</h4>
              <div className="space-y-2">
                {brands.map(brand => (
                  <label key={brand} onClick={() => toggleBrand(brand)} className="flex items-center space-x-3 cursor-pointer group">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedBrands.has(brand) ? 'bg-blue-600 border-blue-600' : 'border-slate-300 group-hover:border-blue-500'}`}>
                      {selectedBrands.has(brand) && <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
                    </div>
                    <span className="text-slate-600 group-hover:text-slate-900 text-sm">{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Availability */}
          <div>
            <h4 className="font-semibold text-slate-700 mb-3 text-sm uppercase tracking-wider">Availability</h4>
            <label onClick={() => setRentOnly(!rentOnly)} className="flex items-center space-x-3 cursor-pointer group">
              <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${rentOnly ? 'bg-green-600 border-green-600' : 'border-slate-300 group-hover:border-green-500'}`}>
                {rentOnly && <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
              </div>
              <span className="text-slate-600 group-hover:text-slate-900 text-sm">Available for Rent Only</span>
            </label>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <Input 
            type="text" 
            placeholder="Search products by name, feature, or description..." 
            className="pl-11 h-14 bg-white border-slate-200 text-base rounded-xl shadow-sm focus-visible:ring-blue-600"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center px-1">
          <p className="text-slate-500 text-sm">
            Showing <span className="font-semibold text-slate-900">{filteredProducts.length}</span> products
          </p>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product._id} className="group overflow-hidden border-slate-200 hover:shadow-xl transition-all duration-300 rounded-2xl flex flex-col bg-white">
                <Link href={`/products/${product.slug.current}`} className="h-56 bg-slate-50 relative block overflow-hidden border-b border-slate-100 p-6">
                  {product.images && product.images.length > 0 ? (
                    <Image 
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">No Image</div>
                  )}
                  {product.isAvailableForRent && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                      For Rent
                    </div>
                  )}
                </Link>
                <CardContent className="p-6 flex flex-col flex-1">
                  <div className="mb-3 flex justify-between items-start">
                    <Badge variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-slate-200">
                      {product.category?.title}
                    </Badge>
                  </div>
                  <Link href={`/products/${product.slug.current}`} className="group-hover:text-blue-600 transition-colors block mb-2">
                    <h3 className="text-xl font-bold text-slate-900 font-heading line-clamp-2 leading-snug">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-3">
                    {product.shortDescription}
                  </p>
                  
                  <Link href={`/products/${product.slug.current}`} className="mt-auto block">
                    <Button className="w-full bg-slate-900 hover:bg-blue-600 text-white rounded-xl transition-colors">
                      View Specifications
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 border-dashed">
            <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No products found</h3>
            <p className="text-slate-500 max-w-md mx-auto">
              We could not find any products matching your current filters and search query. Try adjusting your criteria.
            </p>
            <Button 
              variant="outline" 
              className="mt-6 rounded-xl"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategories(new Set());
                setSelectedBrands(new Set());
                setRentOnly(false);
              }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
