import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-sky-200 rounded-lg flex items-center justify-center">
                <span className="text-sky-700 font-bold text-lg">BJ</span>
              </div>
              <span className="text-xl font-bold">BTech Junction</span>
            </div>
            <p className="text-slate-300 mb-4">
              Empowering engineering students with quality education resources and career opportunities across India's
              premier institutions.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-slate-400 hover:text-sky-400 cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-slate-400 hover:text-sky-400 cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-slate-400 hover:text-sky-400 cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-slate-400 hover:text-sky-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-slate-300 hover:text-sky-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#universities" className="text-slate-300 hover:text-sky-400 transition-colors">
                  Universities
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-sky-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-slate-300 hover:text-sky-400 transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-300 hover:text-sky-400 transition-colors">
                  Study Materials
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-sky-400 transition-colors">
                  Placement Prep
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-sky-400 transition-colors">
                  Mock Tests
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-sky-400 transition-colors">
                  Career Guidance
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-sky-400" />
                <span className="text-slate-300">info@btechjunction.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-sky-400" />
                <span className="text-slate-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-sky-400" />
                <span className="text-slate-300">New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center">
          <p className="text-slate-400">
            © 2024 BTech Junction. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  )
}
