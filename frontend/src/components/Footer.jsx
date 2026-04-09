import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa"
import logo from "../assets/logo.webp"

function Footer() {
  return (
    <footer className="bg-[#0f2f1f] text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 items-start">

        {/* Brand Section */}
        <div className="space-y-4 text-center md:text-left">
          <img
            src={logo}
            alt="Gir Desi Dairy"
            className="w-32 mx-auto md:mx-0 drop-shadow-sm hover:scale-105 transition"
          />
          <p className="text-white/80 text-sm">
            Marketed by <br />
            <span className="font-semibold text-white">
              Rudra Shivam Dairy
            </span>
          </p>
          <p className="text-white/80 text-sm">
            Manufacturing by <br />
            <span className="font-semibold text-white">
              Shivam Dairy
            </span>
          </p>
        </div>

        {/* Contact Section */}
        <div className="space-y-3 text-sm text-white/80 text-center md:text-left">
          <h3 className="text-lg font-semibold text-white">
            Contact Us
          </h3>
          <p>
            123 Green Farm Road, Sector 21, <br />
            Jaipur, Rajasthan – 302020
          </p>
          <p>📞 +91 90000 00000, +91 91111 11111</p>
          <p>✉️ shivamdairyjaipur@gmail.com</p>
        </div>

        {/* Social Media */}
        <div className="space-y-4 text-center md:text-left">
          <h3 className="text-lg font-semibold text-white">
            Follow Us
          </h3>
          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 text-white p-3 rounded-lg
                         hover:bg-[#7fbf9a] hover:text-[#0f2f1f]
                         transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 text-white p-3 rounded-lg
                         hover:bg-[#7fbf9a] hover:text-[#0f2f1f]
                         transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 text-white p-3 rounded-lg
                         hover:bg-[#7fbf9a] hover:text-[#0f2f1f]
                         transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 text-white p-3 rounded-lg
                         hover:bg-[#7fbf9a] hover:text-[#0f2f1f]
                         transition"
            >
              <FaYoutube />
            </a>
          </div>
          <p className="text-xs text-white/60">
            (Social links will be updated soon)
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 mt-12 pt-6 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Shivam Dairy. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer