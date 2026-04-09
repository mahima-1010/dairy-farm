function TrustSection() {
  const points = [
    {
      icon: "✅",
      title: "Pure & Fresh",
      desc: "Our products come directly from our farm with no unnecessary processing.",
    },
    {
      icon: "🌱",
      title: "Sustainable Practices",
      desc: "We follow eco-friendly and responsible farming methods.",
    },
    {
      icon: "🧪",
      title: "Quality Tested",
      desc: "Every product goes through strict quality and safety checks.",
    },
    {
      icon: "🐄",
      title: "Ethical Animal Care",
      desc: "Our livestock is raised with care, comfort, and proper nutrition.",
    },
  ]

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            Quality You Can Trust
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            We believe trust is built through transparency, care, and consistency
            in everything we produce.
          </p>
        </div>

        {/* Trust Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((item) => (
            <div
              key={item.title}
              className="
                group bg-secondary/20 rounded-2xl p-6 text-center
                transition-all duration-300
                hover:-translate-y-1 hover:bg-secondary/30
              "
            >
              <div className="
                text-4xl mb-4
                transition-transform duration-300
                group-hover:scale-110
              ">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-dark mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default TrustSection
