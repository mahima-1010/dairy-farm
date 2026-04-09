function ProductsPreview() {
  const products = [
    {
      icon: "🥛",
      title: "Dairy Products",
      desc: "Fresh milk, curd, ghee and more from our own farm.",
    },
    {
      icon: "🌾",
      title: "Fertilizer",
      desc: "Natural and effective fertilizers for healthy crops.",
    },
    {
      icon: "🐄",
      title: "Cattle Feed",
      desc: "Balanced nutrition to keep livestock healthy and strong.",
    },
    {
      icon: "🌿",
      title: "Herbal Products",
      desc: "Herbal solutions inspired by traditional practices.",
    },
  ]

  return (
    <section className="bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            Our Product Range
          </h2>

          {/* subtle accent line */}
          <div className="w-20 h-1 bg-primary mx-auto my-4 rounded-full" />

          <p className="text-gray-600 max-w-2xl mx-auto">
            Carefully crafted dairy and agricultural products designed to
            support healthy living and sustainable farming.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((item) => (
            <div
              key={item.title}
              className="
                group bg-white rounded-2xl p-6
                border border-primary/30
                transition-all duration-300
                hover:-translate-y-2
                hover:shadow-xl hover:shadow-primary/20
              "
            >
              <div className="text-4xl mb-4 transition-transform duration-300 group-hover:scale-110">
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

export default ProductsPreview
