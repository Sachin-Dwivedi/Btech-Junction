"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm border-b border-sky-100">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/images/btech-junction-logo.png"
              alt="BTech Junction Logo"
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="text-xl font-bold text-slate-800">BTech Junction</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/#universities" className="text-slate-600 hover:text-sky-600 transition-colors">
              Universities
            </Link>
            <Link href="/about" className="text-slate-600 hover:text-sky-600 transition-colors">
              About
            </Link>
            <Link
              href="/careers"
              className="bg-sky-200 text-sky-800 px-4 py-2 rounded-lg hover:bg-sky-300 transition-colors"
            >
              Careers
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-sky-100">
            <div className="flex flex-col space-y-4">
              <Link href="/#universities" className="text-slate-600 hover:text-sky-600 transition-colors">
                Universities
              </Link>
              <Link href="/about" className="text-slate-600 hover:text-sky-600 transition-colors">
                About
              </Link>
              <Link
                href="/careers"
                className="bg-sky-200 text-sky-800 px-4 py-2 rounded-lg hover:bg-sky-300 transition-colors inline-block"
              >
                Careers
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
