import { motion } from "framer-motion"

import award1 from "../assets/awards/01_gopal_ratna_award_government_of_india.png"
import award2 from "../assets/awards/02_icar_innovative_farmer_award_2021.png"
import award3 from "../assets/awards/03_jagjivan_ram_abhinav_kisan_puraskar_2023.png"
import award4 from "../assets/awards/04_g20_agriculture_recognition.png"
import award5 from "../assets/awards/05_national_bureau_animal_genetic_resources.png"
import award6 from "../assets/awards/06_haldhar_organic_farmer_award_2019.png"
import award7 from "../assets/awards/07_state_level_progressive_farmer_award.png"
import award8 from "../assets/awards/08_model_farming_livestock_award.png"

const awards = [
  { img: award2, title: "ICAR Innovative Farmer Award", meta: "2021" },
  { img: award3, title: "Jagjivan Ram Abhinav Kisan Puraskar", meta: "2023" },
  { img: award4, title: "G20 Agriculture Recognition", meta: "International" },
  { img: award5, title: "National Bureau of Animal Genetic Resources", meta: "Recognition" },
  { img: award6, title: "Haldhar Organic Farmer Award", meta: "2019" },
  { img: award7, title: "Progressive Farmer Award", meta: "State Level" },
  { img: award8, title: "Model Farming Excellence Award", meta: "Livestock Sector" },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

export default function RecognitionAwards() {
  return (
    <div className="bg-gradient-to-b from-[#eef7f0] via-white to-white">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-16 text-center">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.9 }}
          className="text-4xl md:text-5xl font-bold text-green-900"
        >
          Recognition & Awards
        </motion.h1>

        <div className="w-20 h-1 bg-green-700 mx-auto mt-6 rounded-full" />

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.25, duration: 0.9 }}
          className="mt-6 max-w-3xl mx-auto text-lg text-gray-600"
        >
          Our journey is marked by recognitions from national institutions,
          research bodies, and government authorities for ethical dairy farming,
          innovation, and sustainable practices.
        </motion.p>
      </section>

      {/* FEATURED AWARD */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="bg-white rounded-3xl shadow-xl p-10 md:p-14 grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.img
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.6 }}
            src={award1}
            alt="Gopal Ratna Award"
            className="rounded-xl shadow-lg"
          />

          <div>
            <span className="inline-block mb-4 px-4 py-1 text-sm rounded-full bg-green-100 text-green-900">
              Government of India
            </span>

            <h2 className="text-3xl font-bold text-green-900">
              Gopal Ratna Award
            </h2>

            <p className="mt-5 text-gray-600 text-lg leading-relaxed">
              Conferred by the Government of India, the Gopal Ratna Award
              recognizes exemplary contribution to the livestock and dairy
              sector through innovation, responsible practices, and impact at
              the national level.
            </p>
          </div>
        </motion.div>
      </section>

      {/* AWARDS GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        <h3 className="text-3xl font-bold text-green-900 text-center mb-4">
          Major Recognitions
        </h3>
        <div className="w-16 h-1 bg-green-700 mx-auto mb-16 rounded-full" />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {awards.slice(0, 6).map((award, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl
                         transition-all duration-500 p-6 group"
            >
              <div className="overflow-hidden rounded-lg mb-5">
                <img
                  src={award.img}
                  alt={award.title}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <h4 className="text-xl font-semibold text-green-900">
                {award.title}
              </h4>
              <p className="text-sm text-gray-500 mt-1">{award.meta}</p>
            </motion.div>
          ))}

          {/* FULL WIDTH FINAL CARD */}
          <motion.div
            variants={fadeUp}
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl
                       transition-all duration-500 p-8 lg:col-span-3"
          >
            <img
              src={awards[6].img}
              alt={awards[6].title}
              className="rounded-lg mb-6 max-w-xl mx-auto"
            />
            <h4 className="text-xl font-semibold text-green-900 text-center">
              {awards[6].title}
            </h4>
            <p className="text-sm text-gray-500 mt-1 text-center">
              {awards[6].meta}
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* OTHER RECOGNITIONS */}
      <section className="max-w-5xl mx-auto px-6 pb-28">
        <h3 className="text-2xl font-bold text-green-900 mb-6">
          Other Recognitions & Honors
        </h3>
        <ul className="space-y-3 text-gray-600 list-disc list-inside">
          <li>Certificates of appreciation from ICAR institutes</li>
          <li>Recognitions from state and district agricultural authorities</li>
          <li>Participation and acknowledgment at national agricultural events</li>
          <li>Institutional recognitions from research and livestock bodies</li>
          <li>Commendations for innovation, sustainability, and farmer outreach</li>
        </ul>
      </section>

      {/* CLOSING STATEMENT */}
      <section className="bg-[#f6fbf8] py-24">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto px-6 text-center text-2xl md:text-3xl
                     font-medium text-green-900 leading-relaxed"
        >
          “Every recognition strengthens our promise of purity,
          responsibility, and trust — delivered through every drop.”
        </motion.p>
      </section>
    </div>
  )
}
