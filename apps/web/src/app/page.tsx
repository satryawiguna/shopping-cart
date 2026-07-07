"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { SearchBar } from "@/components/product/SearchBar";
import { ProductGrid } from "@/components/product/ProductGrid";
import { CartSidebar } from "@/components/cart/CartSidebar";
import { ToastContainer } from "@/components/ui/Toast";
import { useProducts } from "@/hooks/useProducts";
import { useProductSearch } from "@/hooks/useProductSearch";

export default function HomePage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { products, isLoading, error, retry } = useProducts();
  const { searchQuery, setSearchQuery, filteredProducts } =
    useProductSearch(products);

  const isEmpty = !isLoading && !error && searchQuery.trim() !== "" && filteredProducts.length === 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onCartToggle={() => setIsCartOpen((prev) => !prev)}
        isCartOpen={isCartOpen}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Search bar */}
        <div className="mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* Product grid */}
        <ProductGrid
          products={filteredProducts}
          isLoading={isLoading}
          error={error}
          onRetry={retry}
          isEmpty={isEmpty}
        />
      </main>

      {/* Cart sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      {/* Toast notifications */}
      <ToastContainer />
    </div>
  );
}
