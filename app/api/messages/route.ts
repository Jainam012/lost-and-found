import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

// GET all messages for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const recipientId = searchParams.get("recipient_id")

    if (!recipientId) {
      return NextResponse.json({ error: "recipient_id is required" }, { status: 400 })
    }

    const messages = await query(
      `SELECT m.*, s.name as sender_name, s.email as sender_email, i.item_name
       FROM messages m
       JOIN users s ON m.sender_id = s.id
       JOIN items i ON m.item_id = i.id
       WHERE m.recipient_id = ?
       ORDER BY m.created_at DESC`,
      [Number.parseInt(recipientId, 10)],
    )

    return NextResponse.json(messages, { status: 200 })
  } catch (error) {
    console.error("Error fetching messages:", error)
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 })
  }
}

// POST new message (Contact about item)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { item_id, sender_email, sender_name, sender_phone, message, recipient_email } = body

    if (!item_id || !sender_email || !message || !recipient_email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Get or create sender user
    const senderResult: any = await query("SELECT id FROM users WHERE email = ?", [sender_email])

    let senderId: number
    if (Array.isArray(senderResult) && senderResult.length > 0) {
      senderId = senderResult[0].id
    } else {
      const insertResult: any = await query("INSERT INTO users (email, phone, name) VALUES (?, ?, ?)", [
        sender_email,
        sender_phone || null,
        sender_name,
      ])
      senderId = insertResult.insertId
    }

    // Get recipient user
    const recipientResult: any = await query("SELECT id FROM users WHERE email = ?", [recipient_email])

    if (!Array.isArray(recipientResult) || recipientResult.length === 0) {
      return NextResponse.json({ error: "Recipient not found" }, { status: 404 })
    }

    const recipientId = recipientResult[0].id

    // Insert message
    const messageResult: any = await query(
      `INSERT INTO messages (item_id, sender_id, recipient_id, message, email_sent)
       VALUES (?, ?, ?, ?, ?)`,
      [item_id, senderId, recipientId, message, sender_email],
    )

    return NextResponse.json({ id: messageResult.insertId, message: "Message sent successfully" }, { status: 201 })
  } catch (error) {
    console.error("Error sending message:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
