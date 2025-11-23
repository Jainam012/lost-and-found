import { type NextRequest, NextResponse } from "next/server"

// GET available categories
export async function GET(request: NextRequest) {
  try {
    const categories = [
      "Electronics",
      "Jewelry",
      "Clothing",
      "Keys",
      "Wallets",
      "Bags",
      "Accessories",
      "Documents",
      "Books",
      "Sports Equipment",
      "Pet Items",
      "Other",
    ]

    return NextResponse.json({ categories }, { status: 200 })
  } catch (error) {
    console.error("Error fetching categories:", error)
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 })
  }
}
