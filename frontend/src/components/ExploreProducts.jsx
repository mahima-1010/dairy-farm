import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import heroDairy from "../assets/images/hero-dairy.avif";
import dairyImg from "../assets/images/category-dairy.webp";
import cattleFeedImg from "../assets/images/category-cattle-feed.avif";
import fertilizerImg from "../assets/images/category-fertilizer.avif";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const ExploreProducts = () => {
  const navigate = useNavigate();

  const categories = [
    {
      title: "Dairy Products",
      desc: "Fresh milk, curd, ghee and other pure dairy products directly from our farm.",
      img: dairyImg,
      link: "/products/dairy",
      cta: "View Dairy Products →",
    },
    {
      title: "Cattle Feed",
      desc: "Nutritious cattle feed designed to support animal health and improve milk productivity.",
      img: cattleFeedImg,
      link: "/products/cattle-feed",
      cta: "View Cattle Feed →",
    },
    {
      title: "Fertilizer",
      desc: "Natural and organic fertilizers that enrich soil and promote sustainable farming.",
      img: fertilizerImg,
      link: "/products/fertilizer",
      cta: "View Fertilizers →",
    },
  ];

  return (
    <div className="bg-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-green-900 mb-6 leading-tight">
            Pure Products, <br /> Honest Farming
          </h1>

          <div className="w-16 h-1 bg-green-700 mb-6 rounded-full" />

          <p className="text-gray-600 leading-relaxed max-w-xl">
            At Rudrashivam Dairy, we provide farm-fresh dairy and agricultural
            products produced with care, sustainability, and deep respect for
            nature and animals.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <img
            src={heroDairy}
            alt="Dairy farm"
            className="rounded-3xl shadow-xl w-full object-cover"
          />
        </motion.div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="bg-green-50 py-24">
        <div className="max-w-7xl mx-auto px-6">

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-green-900 text-center mb-16"
          >
            Our Product Categories
          </motion.h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-12"
          >
            {categories.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                onClick={() => navigate(item.link)}
                className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-semibold text-green-800 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mb-6">
                    {item.desc}
                  </p>

                  <span className="text-green-800 font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    {item.cta}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-green-900 text-center mb-16"
        >
          Why Choose Rudrashivam Dairy?
        </motion.h2>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-10 text-center"
        >
          {[
            ["Farm Fresh", "Products sourced directly from our farm for maximum freshness."],
            ["Sustainable Practices", "Environment-friendly methods that respect nature."],
            ["Ethical Animal Care", "Healthy animals cared for with compassion and responsibility."],
            ["Quality Focused", "Every product goes through strict quality checks."],
          ].map(([title, text], i) => (
            <motion.div key={i} variants={fadeUp}>
              <h4 className="text-lg font-semibold text-green-800 mb-3">
                {title}
              </h4>
              <p className="text-gray-600">
                {text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

    </div>
  );
};

export default ExploreProducts;
