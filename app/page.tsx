"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PlusIcon, Eye } from "lucide-react"
import type { Item } from "@/lib/types"

export default function Home() {
  const [recentListings, setRecentListings] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch("/api/items?limit=4&offset=0")
        if (response.ok) {
          const data = await response.json()
          setRecentListings(data)
        }
      } catch (error) {
        console.error("Failed to fetch listings:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchListings()
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Help Find Lost Belongings</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Report lost or found items and help reunite people with their belongings. Lost → Search → Reunite.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/report">
              <Button size="lg" className="w-full sm:w-auto">
                <PlusIcon className="w-4 h-4 mr-2" />
                Report Lost Item
              </Button>
            </Link>
            <Link href="/report?type=found">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                <PlusIcon className="w-4 h-4 mr-2" />
                Report Found Item
              </Button>
            </Link>
            <Link href="/browse">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                <Eye className="w-4 h-4 mr-2" />
                View All Items
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Listings Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Recent Listings</h2>
            <p className="text-muted-foreground">Latest items reported in our community</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading listings...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentListings.map((item) => (
                <Link key={item.id} href={`/item/${item.id}`}>
                  <Card className="overflow-hidden hover:border-accent cursor-pointer transition-colors h-full">
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <img
                        src={item.photo_url || "/placeholder.svg?height=200&width=200"}
                        alt={item.item_name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-semibold">
                        {item.item_type === "lost" ? "LOST" : "FOUND"}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-sm line-clamp-1">{item.item_name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{item.location}</p>
                      <p className="text-xs text-muted-foreground">{new Date(item.report_date).toLocaleDateString()}</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="flex justify-center mt-8">
            <Link href="/browse">
              <Button variant="outline" size="lg">
                Browse All Items
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
