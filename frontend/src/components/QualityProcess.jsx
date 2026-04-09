function QualityProcess() {
  const steps = [
    {
      title: "From Our Farm",
      desc: "Milk sourced from healthy, forest-grazing Indian breed Gir cows.",
      icon: "🐄",
    },
    {
      title: "Sustainable Practices",
      desc: "Eco-friendly farming with natural fodder and ethical care.",
      icon: "🌱",
    },
    {
      title: "Quality Tested",
      desc: "Every batch undergoes strict quality and safety checks.",
      icon: "🧪",
    },
    {
      title: "Delivered Fresh",
      desc: "Farm-fresh products delivered on time with complete care.",
      icon: "🚚",
    },
  ]

  return (
    <section className="bg-secondary py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            Quality You Can Trust
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Transparency, care, and consistency at every step of our process.
          </p>
        </div>

        {/* Process Flow */}
        <div className="relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-primary"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition"
              >
                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-primary text-2xl mb-4">
                  {step.icon}
                </div>

                <h3 className="font-semibold text-lg text-dark mb-2">
                  {step.title}
                </h3>

                <p className="text-sm text-gray-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default QualityProcess
