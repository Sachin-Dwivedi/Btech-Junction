import Link from "next/link"
import Image from "next/image"
import { MapPin, Star } from "lucide-react"

interface University {
  id: string
  name: string
  location: string
  ranking: string
  image: string
}

interface UniversityCardProps {
  university: University
}

export function UniversityCard({ university }: UniversityCardProps) {
  return (
    <Link href={`/university/${university.id}`}>
      <div className="bg-white border border-sky-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
        <div className="relative h-48">
          <Image
            src={university.image || "/placeholder.svg"}
            alt={university.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3 bg-yellow-200 text-yellow-800 px-2 py-1 rounded-full text-sm font-semibold">
            {university.ranking}
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-sky-600 transition-colors">
            {university.name}
          </h3>
          <div className="flex items-center text-slate-600 mb-3">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">{university.location}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Star className="h-4 w-4 text-yellow-500 mr-1" />
              <span className="text-sm text-slate-600">Top Ranked</span>
            </div>
            <span className="text-sky-600 text-sm font-medium group-hover:text-sky-700">View Subjects →</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
