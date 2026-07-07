import type { Product } from "@shopping/domain";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Fetch products from the API.
 * Throws ApiError on non-ok responses.
 */
export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("/api/products");

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(
      body.error ?? "無法載入商品，請稍後再試",
      res.status
    );
  }

  const data = await res.json();
  return data.products as Product[];
}
