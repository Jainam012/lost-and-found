import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

// GET items with advanced search and filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const searchTerm = searchParams.get("q")
    const type = searchParams.get("type")
    const category = searchParams.get("category")
    const location = searchParams.get("location")
    const limit = Number.parseInt(searchParams.get("limit") || "20", 10)
    const offset = Number.parseInt(searchParams.get("offset") || "0", 10)

    let sql = `
      SELECT i.*, u.name, u.email, u.phone
      FROM items i
      JOIN users u ON i.user_id = u.id
      WHERE i.status = 'open'
    `
    const params: any[] = []

    // Search by item name or description
    if (searchTerm && searchTerm.trim()) {
      sql += ` AND (i.item_name LIKE ? OR i.description LIKE ?)`
      const likeSearch = `%${searchTerm}%`
      params.push(likeSearch, likeSearch)
    }

    // Filter by type (lost/found)
    if (type && (type === "lost" || type === "found")) {
      sql += ` AND i.item_type = ?`
      params.push(type)
    }

    // Filter by category
    if (category && category.trim()) {
      sql += ` AND i.category = ?`
      params.push(category)
    }

    // Filter by location
    if (location && location.trim()) {
      sql += ` AND i.location LIKE ?`
      params.push(`%${location}%`)
    }

    sql += ` ORDER BY i.created_at DESC LIMIT ? OFFSET ?`
    params.push(limit, offset)

    const items = await query(sql, params)
    return NextResponse.json(items, { status: 200 })
  } catch (error) {
    console.error("Error searching items:", error)
    return NextResponse.json({ error: "Failed to search items" }, { status: 500 })
  }
}
