import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

// GET single message
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const messageId = Number.parseInt(params.id, 10)

    const result: any = await query(
      `SELECT m.*, s.name as sender_name, s.email as sender_email, i.item_name
       FROM messages m
       JOIN users s ON m.sender_id = s.id
       JOIN items i ON m.item_id = i.id
       WHERE m.id = ?`,
      [messageId],
    )

    if (!Array.isArray(result) || result.length === 0) {
      return NextResponse.json({ error: "Message not found" }, { status: 404 })
    }

    // Mark message as read
    await query("UPDATE messages SET read_status = 1 WHERE id = ?", [messageId])

    return NextResponse.json(result[0], { status: 200 })
  } catch (error) {
    console.error("Error fetching message:", error)
    return NextResponse.json({ error: "Failed to fetch message" }, { status: 500 })
  }
}
