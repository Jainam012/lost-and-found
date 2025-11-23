"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload } from "lucide-react"

export default function ReportPage() {
  const router = useRouter()
  const [isLost, setIsLost] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [categories, setCategories] = useState<string[]>([])
  const [photo, setPhoto] = useState<File | null>(null)
  const [formData, setFormData] = useState({
    itemName: "",
    description: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
    location: "",
    email: "",
    phone: "",
    name: "",
  })

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/items/categories")
        if (response.ok) {
          const data = await response.json()
          setCategories(data.categories)
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error)
      }
    }

    fetchCategories()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const form = new FormData()
      form.append("item_name", formData.itemName)
      form.append("description", formData.description)
      form.append("category", formData.category)
      form.append("item_type", isLost ? "lost" : "found")
      form.append("location", formData.location)
      form.append("report_date", formData.date)
      form.append("email", formData.email)
      form.append("phone", formData.phone)
      form.append("name", formData.name)
      if (photo) form.append("photo", photo)

      const response = await fetch("/api/items", {
        method: "POST",
        body: form,
      })

      if (response.ok) {
        router.push("/browse")
      } else {
        alert("Failed to report item")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("Error reporting item")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Header />

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Report an Item</h1>
            <p className="text-muted-foreground">Help us reunite you with your belongings</p>
          </div>

          {/* Toggle */}
          <Card className="p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-semibold">Item Type</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {isLost ? "Reporting a lost item" : "Reporting a found item"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className={isLost ? "font-semibold" : "text-muted-foreground"}>Lost</span>
                <Switch checked={!isLost} onCheckedChange={(checked) => setIsLost(!checked)} />
                <span className={!isLost ? "font-semibold" : "text-muted-foreground"}>Found</span>
              </div>
            </div>
          </Card>

          {/* Form */}
          <Card className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Item Name */}
              <div>
                <Label htmlFor="itemName">Item Name *</Label>
                <Input
                  id="itemName"
                  placeholder="e.g., Silver Watch, Blue Backpack"
                  value={formData.itemName}
                  onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the item in detail (color, brand, distinguishing features, etc.)"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  className="mt-2 min-h-24"
                />
              </div>

              {/* Category */}
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date */}
              <div>
                <Label htmlFor="date">{isLost ? "Date Lost" : "Date Found"} *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              {/* Location */}
              <div>
                <Label htmlFor="location">{isLost ? "Location Lost" : "Location Found"} *</Label>
                <Input
                  id="location"
                  placeholder="e.g., Downtown Mall, Central Park"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                  className="mt-2"
                />
              </div>

              {/* Photo Upload */}
              <div>
                <Label htmlFor="photo">Photo (Optional)</Label>
                <div
                  className="mt-2 border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-card/50 cursor-pointer transition"
                  onClick={() => document.getElementById("photo")?.click()}
                >
                  <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm font-medium">{photo ? photo.name : "Click to upload or drag and drop"}</p>
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG, GIF up to 10MB</p>
                  <Input
                    id="photo"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) setPhoto(file)
                    }}
                  />
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-4 pt-4 border-t">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>
              </div>

              {/* Submit */}
              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Reporting..." : "Submit Report"}
              </Button>
            </form>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
