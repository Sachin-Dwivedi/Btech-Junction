import { Navbar } from "@/components/navbar"
import { CareersForm } from "@/components/careers-form"
import { Footer } from "@/components/footer"

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-slate-800">Join Our Team</h1>
          <p className="text-lg text-center mb-12 text-slate-600">
            Ready to make an impact in education technology? Fill out the form below to apply.
          </p>
          <CareersForm />
        </div>
      </div>
      <Footer />
    </div>
  )
}
