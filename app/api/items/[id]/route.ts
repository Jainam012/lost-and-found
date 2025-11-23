import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

// GET single item details
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const itemId = Number.parseInt(params.id, 10)

    const result: any = await query(
      `SELECT i.*, u.name, u.email, u.phone
       FROM items i
       JOIN users u ON i.user_id = u.id
       WHERE i.id = ?`,
      [itemId],
    )

    if (!Array.isArray(result) || result.length === 0) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 })
    }

    return NextResponse.json(result[0], { status: 200 })
  } catch (error) {
    console.error("Error fetching item:", error)
    return NextResponse.json({ error: "Failed to fetch item" }, { status: 500 })
  }
}

// UPDATE item status
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const itemId = Number.parseInt(params.id, 10)
    const body = await request.json()

    if (!body.status || !["open", "resolved", "archived"].includes(body.status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 })
    }

    await query("UPDATE items SET status = ? WHERE id = ?", [body.status, itemId])

    return NextResponse.json({ message: "Item updated successfully" }, { status: 200 })
  } catch (error) {
    console.error("Error updating item:", error)
    return NextResponse.json({ error: "Failed to update item" }, { status: 500 })
  }
}

// DELETE item
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const itemId = Number.parseInt(params.id, 10)

    const result: any = await query("DELETE FROM items WHERE id = ?", [itemId])

    return NextResponse.json({ message: "Item deleted successfully" }, { status: 200 })
  } catch (error) {
    console.error("Error deleting item:", error)
    return NextResponse.json({ error: "Failed to delete item" }, { status: 500 })
  }
}
