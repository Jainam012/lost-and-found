"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Mail, MapPin, Tag, Calendar } from "lucide-react"
import type { Item } from "@/lib/types"

export default function ItemDetailsPage() {
  const params = useParams()
  const itemId = params.id as string

  const [itemDetails, setItemDetails] = useState<Item | null>(null)
  const [loading, setLoading] = useState(true)
  const [showContactForm, setShowContactForm] = useState(false)
  const [isSubmittingMessage, setIsSubmittingMessage] = useState(false)
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await fetch(`/api/items/${itemId}`)
        if (response.ok) {
          const data = await response.json()
          setItemDetails(data)
        }
      } catch (error) {
        console.error("Failed to fetch item:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [itemId])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!itemDetails) return

    setIsSubmittingMessage(true)
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          item_id: itemDetails.id,
          sender_name: contactForm.name,
          sender_email: contactForm.email,
          sender_phone: contactForm.phone,
          message: contactForm.message,
          recipient_email: itemDetails.email,
        }),
      })

      if (response.ok) {
        alert("Message sent successfully!")
        setContactForm({ name: "", email: "", phone: "", message: "" })
        setShowContactForm(false)
      } else {
        alert("Failed to send message")
      }
    } catch (error) {
      console.error("Error sending message:", error)
      alert("Error sending message")
    } finally {
      setIsSubmittingMessage(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground dark">
        <Header />
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-muted-foreground">Loading item details...</p>
          </div>
        </section>
        <Footer />
      </div>
    )
  }

  if (!itemDetails) {
    return (
      <div className="min-h-screen bg-background text-foreground dark">
        <Header />
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-muted-foreground">Item not found</p>
          </div>
        </section>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Header />

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link href="/browse">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Items
            </Button>
          </Link>

          {/* Item Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Image */}
            <div className="md:col-span-2">
              <Card className="overflow-hidden">
                <div className="relative aspect-square bg-muted">
                  <img
                    src={itemDetails.photo_url || "/placeholder.svg?height=500&width=500"}
                    alt={itemDetails.item_name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    {itemDetails.item_type === "lost" ? "LOST" : "FOUND"}
                  </div>
                </div>
              </Card>
            </div>

            {/* Details Sidebar */}
            <div className="space-y-6">
              <Card className="p-6">
                <h1 className="text-3xl font-bold mb-2">{itemDetails.item_name}</h1>
                <p className="text-muted-foreground mb-6">{itemDetails.category}</p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">{new Date(itemDetails.report_date).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">{itemDetails.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Tag className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-medium">{itemDetails.category}</p>
                    </div>
                  </div>
                </div>

                <Button onClick={() => setShowContactForm(!showContactForm)} className="w-full mt-6">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Poster
                </Button>
              </Card>

              {/* Contact Info Card */}
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Poster Information</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{itemDetails.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a
                      href={`mailto:${itemDetails.email}`}
                      className="text-accent hover:underline font-medium break-all"
                    >
                      {itemDetails.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a href={`tel:${itemDetails.phone}`} className="text-accent hover:underline font-medium">
                      {itemDetails.phone}
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Description */}
          {itemDetails.description && (
            <Card className="p-6 mt-8">
              <h2 className="text-2xl font-bold mb-4">Description</h2>
              <p className="text-foreground leading-relaxed">{itemDetails.description}</p>
            </Card>
          )}

          {/* Contact Form */}
          {showContactForm && (
            <Card className="p-6 mt-8">
              <h2 className="text-2xl font-bold mb-4">Send Message to Poster</h2>
              <form onSubmit={handleSendMessage} className="space-y-4">
                <div>
                  <Label htmlFor="contact-name">Your Name *</Label>
                  <Input
                    id="contact-name"
                    placeholder="Your name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-email">Your Email *</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-phone">Your Phone</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-message">Message *</Label>
                  <Textarea
                    id="contact-message"
                    placeholder="Write your message here..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    required
                    className="mt-2 min-h-24"
                  />
                </div>

                <div className="flex gap-3">
                  <Button type="submit" disabled={isSubmittingMessage}>
                    {isSubmittingMessage ? "Sending..." : "Send Message"}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowContactForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
