import { motion } from "framer-motion"

import hero from "../assets/hero.avif"
import girCow from "../assets/gir-cow.avif"
import fodder from "../assets/fodder.avif"
import milking from "../assets/milking.avif"
import delivery from "../assets/delivery.webp"

export default function About() {
  return (
    <div className="bg-[#f7fbf8] overflow-hidden">

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <motion.img
          src={hero}
          alt="Dairy Ecosystem"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/50" />

        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div className="max-w-4xl text-white">
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9 }}
              className="text-4xl md:text-6xl font-bold tracking-tight"
            >
              Rooted in Tradition.
              <br />
              Driven by Purity.
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="mt-6 text-lg md:text-xl text-white/90 leading-relaxed"
            >
              A living dairy ecosystem where Gir cows, nature,
              <br className="hidden md:block" />
              and humans coexist in harmony — from grass to glass.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ================= PHILOSOPHY ================= */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-green-900">
            Milk is not manufactured.
          </h2>
          <p className="mt-4 text-lg text-green-700">
            It is nurtured with patience, care, and respect.
          </p>

          <p className="mt-10 text-gray-700 leading-relaxed text-lg">
            At our dairy farm, every decision is guided by nature.
            We follow time-tested practices that honor the cow,
            the land, and the people who consume our milk.
          </p>

          <p className="mt-6 text-gray-800 font-medium">
            No shortcuts. No chemicals. No compromises.
            <br />
            <span className="text-green-800">
              Only honesty — from grass to glass.
            </span>
          </p>
        </motion.div>
      </section>

      {/* ================= FEATURE CARDS ================= */}
      <section className="pb-28 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {[
            {
              img: girCow,
              title: "Pure Breed Gir Cows",
              text: "Our Gir cows live stress-free lives, grazing naturally and treated as family — never as machines."
            },
            {
              img: fodder,
              title: "Organic Green Fodder",
              text: "We grow our own fodder using chemical-free, seasonal, and nutrient-rich farming practices."
            },
            {
              img: milking,
              title: "Traditional Milking",
              text: "Milk is extracted slowly and gently, respecting the cow’s natural rhythm and comfort."
            },
            {
              img: delivery,
              title: "Fresh Doorstep Delivery",
              text: "Milk reaches your home fresh every morning — untouched, unprocessed, and pure."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="overflow-hidden rounded-t-3xl">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-56 w-full object-cover transform group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-green-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </section>

      {/* ================= FINAL STATEMENT ================= */}
      <section
        className="relative h-[55vh] flex items-center justify-center text-center px-6 bg-fixed"
        style={{
          backgroundImage: `url(${hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-green-900/60 to-green-900/40" />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl text-white"
        >
          <h2 className="text-3xl md:text-4xl font-semibold">
            This is not a factory.
          </h2>
          <p className="mt-5 text-lg text-white/90 leading-relaxed">
            It’s a living ecosystem — where purity begins long
            before milk is poured.
          </p>
        </motion.div>
      </section>

    </div>
  )
}
