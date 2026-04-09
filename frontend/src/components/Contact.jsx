import { Mail, Phone, MapPin } from "lucide-react"
import contactBg from "../assets/contact.avif"

function Contact() {
  return (
    <div
      className="py-20 bg-cover bg-center animate-fadeIn"
      style={{ backgroundImage: `url(${contactBg})` }}
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <h1
          className="text-5xl md:text-6xl text-green-900 text-center mb-14"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Contact Us
        </h1>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* LEFT CARD */}
          <div className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-lg transition hover:shadow-2xl hover:scale-[1.01]">
            <h2 className="text-xl font-semibold text-green-900 mb-6">
              Contact Rudrashivam Dairy
            </h2>

            <p className="text-gray-700 mb-8">
              Feel free to contact us for any queries related to our dairy
              products and services. We’re always happy to help.
            </p>

            <div className="space-y-5 text-gray-800">
              <div className="flex items-start gap-4">
                <MapPin className="text-green-800 mt-1" />
                <p>
                  123 Green Farm Road, Sector 21,<br />
                  Jaipur, Rajasthan – 302020
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-green-800" />
                <p>
                  +91 90000 00000<br />
                  +91 91111 11111
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-green-800" />
                <p>shivamdairyjaipur@gmail.com</p>
              </div>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-lg transition hover:shadow-2xl hover:scale-[1.01]">
            <h2 className="text-xl font-semibold text-green-900 mb-6">
              Send Us a Message
            </h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full border border-gray-200 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900/30 bg-white/80"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-200 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900/30 bg-white/80"
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                className="w-full border border-gray-200 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900/30 bg-white/80"
              />

              <textarea
                rows="4"
                placeholder="Your Query"
                className="w-full border border-gray-200 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900/30 bg-white/80"
              ></textarea>

              <button
                type="button"
                className="mt-2 bg-green-700 text-white px-7 py-2.5 rounded-full hover:bg-green-800 transition-all shadow-md hover:shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Contact