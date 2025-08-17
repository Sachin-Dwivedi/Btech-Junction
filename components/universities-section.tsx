"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { UniversityCard } from "./university-card"

const universities = [
  { id: "iit-delhi", name: "IIT Delhi", location: "New Delhi", ranking: "#1", image: "/iit-delhi-campus.png" },
  { id: "iit-bombay", name: "IIT Bombay", location: "Mumbai", ranking: "#2", image: "/iit-bombay-campus.png" },
  { id: "iit-kanpur", name: "IIT Kanpur", location: "Kanpur", ranking: "#3", image: "/iit-kanpur-campus.png" },
  { id: "iit-madras", name: "IIT Madras", location: "Chennai", ranking: "#4", image: "/iit-madras-campus.png" },
  {
    id: "nit-trichy",
    name: "NIT Trichy",
    location: "Tiruchirappalli",
    ranking: "#5",
    image: "/nit-trichy-campus.png",
  },
  { id: "bits-pilani", name: "BITS Pilani", location: "Pilani", ranking: "#6", image: "/bits-pilani-campus.png" },
  { id: "vit-vellore", name: "VIT Vellore", location: "Vellore", ranking: "#7", image: "/vit-vellore-campus.png" },
  { id: "dtu-delhi", name: "DTU Delhi", location: "New Delhi", ranking: "#8", image: "/dtu-delhi-campus.png" },
]

export function UniversitiesSection() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredUniversities = universities
    .filter((university) => university.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (searchTerm && a.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        return -1
      }
      return 0
    })

  return (
    <section id="universities" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Top Universities</h2>
          <p className="text-xl text-slate-600 mb-8">Explore India's premier engineering institutions</p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search universities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Universities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredUniversities.map((university) => (
            <UniversityCard key={university.id} university={university} />
          ))}
        </div>
      </div>
    </section>
  )
}
