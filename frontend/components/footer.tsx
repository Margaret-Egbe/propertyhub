import Link from "next/link"
import { Facebook, Heart, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center text-white font-bold md:hidden lg:flex">
                H
              </div>
              <span className="font-bold bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
                PropertyHub
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Book luxury vacation rentals, premium villas, and high-end apartments worldwide.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Homes
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Experiences
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Travel Guides
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Hosting</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Host Your Home
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Hosting Guide
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Resources
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Safety
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

         <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 HomeHaven. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-primary-lighter flex items-center justify-center hover:bg-primary transition-smooth">
              <Facebook className="w-4 h-4 text-primary hover:text-white" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-primary-lighter flex items-center justify-center hover:bg-primary transition-smooth">
              <Instagram className="w-4 h-4 text-primary hover:text-white" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-primary-lighter flex items-center justify-center hover:bg-primary transition-smooth">
              <Twitter className="w-4 h-4 text-primary hover:text-white" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
