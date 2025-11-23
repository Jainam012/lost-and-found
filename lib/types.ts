export interface User {
  id: number
  email: string
  phone?: string
  name: string
  created_at: Date
  updated_at: Date
}

export interface Item {
  id: number
  user_id: number
  item_name: string
  description?: string
  category: string
  item_type: "lost" | "found"
  location: string
  report_date: string
  photo_url?: string
  status: "open" | "resolved" | "archived"
  created_at: Date
  updated_at: Date
  user?: User
}

export interface Message {
  id: number
  item_id: number
  sender_id: number
  recipient_id: number
  subject?: string
  message: string
  email_sent?: string
  read_status: number
  created_at: Date
}

export interface ReportItemInput {
  item_name: string
  description: string
  category: string
  item_type: "lost" | "found"
  location: string
  report_date: string
  photo_url?: string
  email: string
  phone?: string
  name: string
}
