import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import path from "path"
import fs from "fs"

// GET all items or filter by type
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")
    const limit = Number.parseInt(searchParams.get("limit") || "20", 10)
    const offset = Number.parseInt(searchParams.get("offset") || "0", 10)

    let sql = `
      SELECT i.*, u.name, u.email, u.phone
      FROM items i
      JOIN users u ON i.user_id = u.id
      WHERE i.status = 'open'
    `
    const params: any[] = []

    if (type && (type === "lost" || type === "found")) {
      sql += ` AND i.item_type = ?`
      params.push(type)
    }

    // MySQL doesn't support ? for LIMIT/OFFSET — interpolate safely
    sql += ` ORDER BY i.created_at DESC LIMIT ${limit} OFFSET ${offset}`

    const items = await query(sql, params)
    return NextResponse.json(items, { status: 200 })
  } catch (error) {
    console.error("Error fetching items:", error)
    return NextResponse.json({ error: "Failed to fetch items" }, { status: 500 })
  }
}

// POST new item (Report Lost/Found)
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    const body = {
      item_name: formData.get("item_name") as string,
      description: formData.get("description") as string,
      category: formData.get("category") as string,
      item_type: formData.get("item_type") as string,
      location: formData.get("location") as string,
      report_date: formData.get("report_date") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      name: formData.get("name") as string,
    }

    const file = formData.get("photo") as File | null
    let photoUrl: string | null = null

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const filename = `${Date.now()}-${file.name}`
      const uploadDir = path.join(process.cwd(), "public", "uploads")

      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true })
      }

      const filePath = path.join(uploadDir, filename)
      fs.writeFileSync(filePath, buffer)
      photoUrl = `/uploads/${filename}`
    }

    // Get or create user
    const userResult: any = await query("SELECT id FROM users WHERE email = ?", [body.email])
    let userId: number
    if (Array.isArray(userResult) && userResult.length > 0) {
      userId = userResult[0].id
    } else {
      const insertResult: any = await query(
        "INSERT INTO users (email, phone, name) VALUES (?, ?, ?)",
        [body.email, body.phone || null, body.name],
      )
      userId = insertResult.insertId
    }

    // Insert item
    const itemResult: any = await query(
      `INSERT INTO items (user_id, item_name, description, category, item_type, location, report_date, photo_url, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open')`,
      [
        userId,
        body.item_name,
        body.description || null,
        body.category,
        body.item_type,
        body.location,
        body.report_date,
        photoUrl,
      ],
    )

    return NextResponse.json({ id: itemResult.insertId, message: "Item reported successfully" }, { status: 201 })
  } catch (error) {
    console.error("Error creating item:", error)
    return NextResponse.json({ error: "Failed to report item" }, { status: 500 })
  }
}
