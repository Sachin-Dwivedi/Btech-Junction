import Image from "next/image"

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-white to-sky-50 py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
          {/* Left side - Tagline */}
          <div className="flex-1 text-center lg:text-left">
            <blockquote className="text-4xl lg:text-5xl font-bold text-slate-800 leading-tight mb-6">
              "Empowering Engineers, <br />
              <span className="text-sky-600">Connecting Futures"</span>
            </blockquote>
            <p className="text-xl text-slate-600 mb-8">
              Your gateway to premier engineering education across India's top universities
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#universities"
                className="bg-sky-500 text-white px-8 py-3 rounded-lg hover:bg-sky-600 transition-colors font-semibold"
              >
                Explore Universities
              </a>
              <a
                href="/about"
                className="bg-yellow-100 text-yellow-800 px-8 py-3 rounded-lg hover:bg-yellow-200 transition-colors font-semibold"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right side - Photo */}
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 bg-sky-100 rounded-full flex items-center justify-center overflow-hidden">
                <Image
                  src="/images/founder-ceo.png"
                  alt="BTech Junction Founder & CEO"
                  width={320}
                  height={320}
                  className="rounded-full object-cover scale-110"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-yellow-200 text-yellow-800 px-4 py-2 rounded-lg font-semibold shadow-lg">
                Founder & CEO
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
