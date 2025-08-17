import { Navbar } from "@/components/navbar"
import { SubjectsSection } from "@/components/subjects-section"
import { Footer } from "@/components/footer"

interface UniversityPageProps {
  params: {
    id: string
  }
}

export default function UniversityPage({ params }: UniversityPageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <SubjectsSection universityId={params.id} />
      <Footer />
    </div>
  )
}
