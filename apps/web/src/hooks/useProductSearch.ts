"use client";

import { useState, useMemo } from "react";
import type { Product } from "@shopping/domain";

interface UseProductSearchResult {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredProducts: Product[];
}

export function useProductSearch(products: Product[]): UseProductSearchResult {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const keyword = searchQuery.toLowerCase().trim();
    return products.filter((p) => p.name.toLowerCase().includes(keyword));
  }, [products, searchQuery]);

  return { searchQuery, setSearchQuery, filteredProducts };
}
