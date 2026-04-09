import { useState, useEffect, useRef } from "react"
import { NavLink, useNavigate, useLocation } from "react-router-dom"
import logo from "../assets/logo.webp"
import CartDrawer from "./CartDrawer"

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [cartOpen, setCartOpen] = useState(false)

  const productsRef = useRef(null)
  const accountRef = useRef(null)

  const navigate = useNavigate()
  const location = useLocation()

  const token = localStorage.getItem("token")

  /* =========================
     CHECK LOGIN
  ========================= */
  useEffect(() => {
    setIsLoggedIn(!!token)
  }, [token])

  /* =========================
     FETCH CART COUNT (BACKEND)
  ========================= */
  const fetchCartCount = async () => {
    if (!token) {
      setCartCount(0)
      return
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/cart`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await res.json()

      if (Array.isArray(data)) {
        const totalItems = data.reduce(
          (acc, item) => acc + item.quantity,
          0
        )
        setCartCount(totalItems)
      }
    } catch (error) {
      console.error("Cart count error:", error)
    }
  }

  /* =========================
     UPDATE COUNT ON ROUTE CHANGE
  ========================= */
  useEffect(() => {
    fetchCartCount()
  }, [location])

  /* =========================
     CLOSE DROPDOWNS
  ========================= */
  useEffect(() => {
    function handleClickOutside(e) {
      if (productsRef.current && !productsRef.current.contains(e.target)) {
        setProductsOpen(false)
      }
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  /* =========================
     LOGOUT
  ========================= */
  function handleLogout() {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setIsLoggedIn(false)
    setCartCount(0)
    setAccountOpen(false)
    navigate("/login")
  }

  const navItem = ({ isActive }) =>
    `relative px-1 py-2 rounded transition-all duration-300
     ${
       isActive
         ? "text-green-900 font-semibold after:w-full"
         : "text-gray-700 hover:text-green-900"
     }
     after:absolute after:left-0 after:-bottom-1 after:h-[2px]
     after:bg-green-900 after:w-0 after:transition-all after:duration-300
     hover:after:w-full`

  return (
    <>
      <header className="bg-secondary border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">

            {/* LOGO */}
            <NavLink to="/" className="flex items-center gap-2">
              <img src={logo} alt="Rudrashivam Dairy" className="h-10" />
            </NavLink>

            {/* DESKTOP MENU */}
            <nav className="hidden md:flex items-center gap-8 font-medium">

              <NavLink to="/" className={navItem}>Home</NavLink>
              <NavLink to="/about" className={navItem}>About Us</NavLink>

              {/* PRODUCTS */}
              <div className="relative" ref={productsRef}>
                <button
                  onClick={() => {
                    setProductsOpen(prev => !prev)
                    setAccountOpen(false)
                  }}
                  className="text-gray-700 hover:text-green-900"
                >
                  Products ▾
                </button>

                {productsOpen && (
                  <div className="absolute top-10 left-0 bg-white rounded-xl shadow-lg w-56 py-2 z-50">
                    {[
                      { label: "Dairy Products", path: "/products/dairy" },
                      { label: "Fertilizer", path: "/products/fertilizer" },
                      { label: "Cattle Feed", path: "/products/cattle-feed" },
                    ].map(item => (
                      <div
                        key={item.label}
                        onClick={() => {
                          setActiveProduct(item.label)
                          setProductsOpen(false)
                          navigate(item.path)
                        }}
                        className={`px-5 py-2 text-sm cursor-pointer transition-all
                          ${
                            activeProduct === item.label
                              ? "bg-green-100 text-green-900 font-semibold"
                              : "hover:bg-green-50"
                          }`}
                      >
                        {item.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <NavLink to="/contact" className={navItem}>Contact Us</NavLink>

              {/* 🛒 CART */}
              <div
                onClick={() => setCartOpen(true)}
                className="relative cursor-pointer text-green-900 text-xl"
              >
                🛒
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </div>

              {/* LOGIN / ACCOUNT */}
              {!isLoggedIn ? (
                <NavLink
                  to="/login"
                  className="ml-4 px-5 py-2 rounded-full bg-green-900 text-white hover:bg-green-800 transition"
                >
                  Login
                </NavLink>
              ) : (
                <div className="relative ml-4" ref={accountRef}>
                  <button
                    onClick={() => {
                      setAccountOpen(prev => !prev)
                      setProductsOpen(false)
                    }}
                    className="flex items-center gap-2 text-green-900 font-semibold"
                  >
                    👤 My Account ▾
                  </button>

                  {accountOpen && (
                    <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-xl w-40 z-50">
                      <NavLink
                        to="/account"
                        onClick={() => setAccountOpen(false)}
                        className="block px-4 py-2 hover:bg-green-50"
                      >
                        Profile
                      </NavLink>

                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}

            </nav>

            {/* MOBILE BUTTON */}
            <button
              className="md:hidden text-green-900 text-xl"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              ☰
            </button>

          </div>
        </div>
      </header>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </>
  )
}

export default Navbar