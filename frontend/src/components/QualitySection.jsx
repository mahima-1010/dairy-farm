import qualityImg from "../assets/quality.webp"

function QualitySection() {
  return (
    <section className="relative bg-gradient-to-b from-white to-secondary/60 py-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* Image */}
        <div className="relative group">
          <img
            src={qualityImg}
            alt="Quality Dairy Process"
            className="w-full h-[360px] md:h-[420px] object-cover rounded-3xl shadow-xl transition-transform duration-300 group-hover:scale-[1.02]"
          />

          {/* Floating badge */}
          <div className="absolute bottom-4 left-4 bg-primary text-dark px-5 py-2 rounded-full text-sm font-medium shadow-md">
            Quality Assured
          </div>
        </div>

        {/* Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            Quality You Can Trust
          </h2>

          <p className="text-gray-600 mb-8 leading-relaxed max-w-xl">
            Transparency, care, and consistency guide every step of our dairy
            journey — from farm to your home.
          </p>

          <ul className="space-y-5 text-gray-700">
            {[
              {
                title: "From Our Farm",
                text: "Milk sourced from healthy Indian breed Gir cows.",
              },
              {
                title: "Sustainable Practices",
                text: "Natural fodder, ethical animal care, and eco-friendly farming.",
              },
              {
                title: "Quality Tested",
                text: "Every batch passes strict quality and safety checks.",
              },
              {
                title: "Delivered Fresh",
                text: "Farm-fresh products delivered on time with care.",
              },
            ].map((item, index) => (
              <li
                key={index}
                className="flex gap-4 items-start transition hover:translate-x-1"
              >
                <span className="text-emerald-600 text-xl mt-1">✔</span>
                <p>
                  <strong>{item.title}:</strong> {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  )
}

export default QualitySection
