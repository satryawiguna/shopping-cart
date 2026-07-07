import { NextResponse } from "next/server";
import { mockProducts } from "@/lib/products";

export async function GET() {
  // Simulate network delay (800ms)
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Simulate occasional server error (5% chance) for testing error state
  if (Math.random() < 0.05) {
    return NextResponse.json(
      { error: "伺服器暫時無法使用，請稍後再試" },
      { status: 500 }
    );
  }

  return NextResponse.json({ products: mockProducts });
}
