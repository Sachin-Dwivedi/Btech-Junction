import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-slate-800">About BTech Junction</h1>
          <div className="prose prose-lg mx-auto text-slate-600">
            <p className="text-xl leading-relaxed mb-6">
              BTech Junction is your premier destination for comprehensive engineering education resources. We connect
              students with top universities across India, providing access to quality educational content and career
              opportunities.
            </p>
            <p className="leading-relaxed mb-6">
              Our platform bridges the gap between academic excellence and industry requirements, helping students make
              informed decisions about their educational journey and career paths.
            </p>
            <p className="leading-relaxed">
              With partnerships across leading engineering institutions, we're committed to empowering the next
              generation of engineers and technologists.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
