import { useNavigate } from "react-router-dom"
import cowsImage from "../assets/cows.avif"

function IntroSection() {
  const navigate = useNavigate()

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT: TEXT */}
          <div className="space-y-6 animate-fadeLeft">

            <span className="inline-block px-3 py-1 text-xs md:text-sm rounded-full bg-accent/60 text-dark">
              Farm Fresh & Natural
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-dark leading-tight">
              From Our Dairy Farm <br /> To Your Home
            </h1>

            <p className="text-gray-700 text-base md:text-lg max-w-xl">
              We produce pure dairy and agricultural products using
              sustainable practices, modern techniques, and deep respect
              for nature and animal care.
            </p>

            {/* CTA Button */}
            <button
              onClick={() => navigate("/products")}
              className="
                inline-flex items-center
                px-6 py-3 rounded-lg
                bg-dark text-white
                transition-all duration-200
                hover:-translate-y-0.5 hover:shadow-lg hover:shadow-dark/20
                active:translate-y-0
              "
            >
              Explore Our Products
            </button>
          </div>

          {/* RIGHT: IMAGE */}
          <div className="animate-fadeRight">
            <img
              src={cowsImage}
              alt="Dairy Farm Cows"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  )
}

export default IntroSection
