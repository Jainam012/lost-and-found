"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SearchIcon } from "lucide-react"
import type { Item } from "@/lib/types"

export default function BrowsePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [itemType, setItemType] = useState("all")
  const [category, setCategory] = useState("")
  const [location, setLocation] = useState("")
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState<string[]>([])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/items/categories")
        if (response.ok) {
          const data = await response.json()
          setCategories(["All Categories", ...data.categories])
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error)
      }
    }

    fetchCategories()
  }, [])

  useEffect(() => {
    const loadItems = async () => {
      setLoading(true)
      try {
        const response = await fetch("/api/items?limit=20")
        if (response.ok) {
          const data = await response.json()
          setItems(data)
        }
      } catch (error) {
        console.error("Failed to load items:", error)
      } finally {
        setLoading(false)
      }
    }

    loadItems()
  }, [])

  const handleSearch = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchTerm) params.append("q", searchTerm)
      if (itemType !== "all") params.append("type", itemType)
      if (category && category !== "All Categories") params.append("category", category)
      if (location) params.append("location", location)

      const response = await fetch(`/api/items/search?${params.toString()}`)
      if (response.ok) {
        const data = await response.json()
        setItems(data)
      }
    } catch (error) {
      console.error("Failed to search items:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Header />

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Browse Items</h1>
            <p className="text-muted-foreground">Search and filter lost or found items</p>
          </div>

          {/* Search and Filters */}
          <Card className="p-6 mb-8">
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Label htmlFor="search" className="text-sm font-medium mb-2 block">
                  Search Items
                </Label>
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Search by item name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Filters Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Type Filter */}
                <div>
                  <Label htmlFor="type" className="text-sm font-medium mb-2 block">
                    Type
                  </Label>
                  <Select value={itemType} onValueChange={setItemType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Items</SelectItem>
                      <SelectItem value="lost">Lost</SelectItem>
                      <SelectItem value="found">Found</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Category Filter */}
                <div>
                  <Label htmlFor="category" className="text-sm font-medium mb-2 block">
                    Category
                  </Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat === "All Categories" ? "all" : cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location Filter */}
                <div>
                  <Label htmlFor="location" className="text-sm font-medium mb-2 block">
                    Location
                  </Label>
                  <Input
                    id="location"
                    placeholder="Search by location..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              {/* Search and Reset Buttons */}
              <div className="flex justify-between gap-2">
                <Button onClick={handleSearch} disabled={loading}>
                  <SearchIcon className="w-4 h-4 mr-2" />
                  {loading ? "Searching..." : "Search"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchTerm("")
                    setItemType("all")
                    setCategory("")
                    setLocation("")
                    setItems([])
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          </Card>

          {/* Results */}
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">
              Found {items.length} item{items.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Items Grid */}
          {loading ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">Loading items...</p>
            </Card>
          ) : items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item) => (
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
                      <h3 className="font-semibold line-clamp-1">{item.item_name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{item.category}</p>
                      <p className="text-xs text-muted-foreground">{item.location}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(item.report_date).toLocaleDateString()}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No items found matching your filters.</p>
              <Button
                variant="outline"
                className="mt-4 bg-transparent"
                onClick={() => {
                  setSearchTerm("")
                  setItemType("all")
                  setCategory("")
                  setLocation("")
                }}
              >
                Clear Filters
              </Button>
            </Card>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
