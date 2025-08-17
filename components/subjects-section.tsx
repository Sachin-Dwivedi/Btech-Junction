"use client"

import { useState } from "react"
import { Search, Book, Clock, Users } from "lucide-react"

const subjectsByUniversity: Record<
  string,
  Array<{
    id: string
    name: string
    code: string
    credits: number
    semester: string
    description: string
  }>
> = {
  "iit-delhi": [
    {
      id: "cs101",
      name: "Introduction to Programming",
      code: "CS101",
      credits: 4,
      semester: "1st",
      description: "Fundamentals of programming using C/C++",
    },
    {
      id: "ma101",
      name: "Mathematics I",
      code: "MA101",
      credits: 4,
      semester: "1st",
      description: "Calculus and Linear Algebra",
    },
    {
      id: "ph101",
      name: "Physics I",
      code: "PH101",
      credits: 3,
      semester: "1st",
      description: "Mechanics and Thermodynamics",
    },
    {
      id: "cs201",
      name: "Data Structures",
      code: "CS201",
      credits: 4,
      semester: "3rd",
      description: "Arrays, Linked Lists, Trees, and Graphs",
    },
    {
      id: "cs301",
      name: "Database Systems",
      code: "CS301",
      credits: 3,
      semester: "5th",
      description: "Relational databases and SQL",
    },
    {
      id: "cs401",
      name: "Machine Learning",
      code: "CS401",
      credits: 4,
      semester: "7th",
      description: "Introduction to ML algorithms",
    },
  ],
  "iit-bombay": [
    {
      id: "ee101",
      name: "Basic Electrical Engineering",
      code: "EE101",
      credits: 3,
      semester: "1st",
      description: "Circuit analysis and electrical machines",
    },
    {
      id: "me101",
      name: "Engineering Mechanics",
      code: "ME101",
      credits: 4,
      semester: "1st",
      description: "Statics and dynamics of particles",
    },
    {
      id: "ch101",
      name: "Chemistry",
      code: "CH101",
      credits: 3,
      semester: "1st",
      description: "General and organic chemistry",
    },
    {
      id: "ee201",
      name: "Signals and Systems",
      code: "EE201",
      credits: 4,
      semester: "3rd",
      description: "Continuous and discrete signals",
    },
  ],
}

interface SubjectsSectionProps {
  universityId: string
}

export function SubjectsSection({ universityId }: SubjectsSectionProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const subjects = subjectsByUniversity[universityId] || []

  const universityNames: Record<string, string> = {
    "iit-delhi": "IIT Delhi",
    "iit-bombay": "IIT Bombay",
    "iit-kanpur": "IIT Kanpur",
    "iit-madras": "IIT Madras",
    "nit-trichy": "NIT Trichy",
    "bits-pilani": "BITS Pilani",
    "vit-vellore": "VIT Vellore",
    "dtu-delhi": "DTU Delhi",
  }

  const filteredSubjects = subjects
    .filter(
      (subject) =>
        subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        subject.code.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => {
      if (
        searchTerm &&
        (a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          a.code.toLowerCase().includes(searchTerm.toLowerCase()))
      ) {
        return -1
      }
      return 0
    })

  return (
    <section className="py-20 bg-sky-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">{universityNames[universityId]} - Subjects</h1>
          <p className="text-xl text-slate-600 mb-8">Explore the comprehensive curriculum and course offerings</p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search subjects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white"
            />
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubjects.map((subject) => (
            <div
              key={subject.id}
              className="bg-white border border-sky-100 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <Book className="h-6 w-6 text-sky-600 mr-2" />
                  <span className="text-sm font-semibold text-sky-600 bg-sky-100 px-2 py-1 rounded">
                    {subject.code}
                  </span>
                </div>
                <span className="text-sm text-yellow-700 bg-yellow-100 px-2 py-1 rounded">
                  {subject.credits} Credits
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-800 mb-2">{subject.name}</h3>

              <p className="text-slate-600 text-sm mb-4">{subject.description}</p>

              <div className="flex items-center justify-between text-sm text-slate-500">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{subject.semester} Semester</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  <span>Core Subject</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSubjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600 text-lg">
              {searchTerm
                ? "No subjects found matching your search."
                : "No subjects available for this university yet."}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
