"use client"

import Link from "next/link"
import { Heart, Menu, User, X, Home } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function Navbar({ isDark = false }: { isDark?: boolean }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className={`sticky top-0 z-50 glass ${isDark ? "bg-foreground/5" : "bg-white/90"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
            <Home className="text-white" size={24} />
            </div>
            <span className="font-bold text-lg sm:inline bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              PropertyHub
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/search" className="text-sm hover:text-primary transition">
              Explore
            </Link>
            <Link href="/host-dashboard" className="text-sm hover:text-primary transition">
              Host
            </Link>
            <Link href="/trips" className="text-sm hover:text-primary transition">
              Trips
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-2 hover:bg-secondary rounded-full transition hidden sm:block">
              <Heart size={20} className="text-primary" />
            </button>
            <Link href="/profile">
              <button className="p-2 hover:bg-secondary rounded-full transition">
                <User size={20} className="text-primary" />
              </button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:flex rounded-full border-primary text-primary hover:bg-secondary bg-transparent"
            >
              Sign In
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 hover:bg-secondary rounded-full transition"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <Link href="/" className="block py-2 text-sm hover:text-primary transition">
              Explore
            </Link>
            <Link href="/host-dashboard" className="block py-2 text-sm hover:text-primary transition">
              Host
            </Link>
            <Link href="/trips" className="block py-2 text-sm hover:text-primary transition">
              Trips
            </Link>
            <Button className="w-full mt-2 rounded-full bg-primary hover:bg-primary/90 text-white">Sign In</Button>
          </div>
        )}
      </div>
    </nav>
  )
}
