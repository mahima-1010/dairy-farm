function WhyChooseUs() {
  return (
    <section className="bg-secondary/70 py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
          Why Choose Us
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-14">
          We don’t just sell dairy products — we deliver trust, purity, and
          consistency built over years of responsible farming.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {[
            { value: "15+", label: "Years of Experience" },
            { value: "100%", label: "Natural & Pure" },
            { value: "500+", label: "Happy Families" },
            { value: "On-Time", label: "Reliable Delivery" },
          ].map((item, index) => (
            <div
              key={index}
              className="group"
            >
              <div className="text-4xl md:text-5xl font-bold text-dark mb-2 transition-transform duration-300 group-hover:scale-105">
                {item.value}
              </div>
              <div className="text-gray-600 text-sm md:text-base">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Supporting line */}
        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
          From ethically raised Gir cows to eco-friendly farming and strict
          quality checks — every step of our process is designed to ensure you
          receive the freshest, healthiest dairy products possible.
        </p>
      </div>
    </section>
  )
}

export default WhyChooseUs
