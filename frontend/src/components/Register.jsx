import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import bg from "../assets/login-bg.avif"
import logo from "../assets/logo.webp"

function Register() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [mobile, setMobile] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleRegister(e) {
    e.preventDefault()

    // Basic frontend validation
    if (password !== confirmPassword) {
      alert("Passwords do not match")
      return
    }

    setLoading(true)

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName,
            email,
            mobile,
            password,
          }),
        }
      )

      const data = await res.json()

      if (!res.ok) {
        alert(data.message || "Registration failed")
        setLoading(false)
        return
      }

      alert("Account created successfully! Please login.")
      navigate("/login")
    } catch (error) {
      alert("Cannot connect to server")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center px-4"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm"></div>

      <form
        onSubmit={handleRegister}
        className="relative z-10 w-full max-w-sm
                   bg-white/70 backdrop-blur-xl
                   border border-white/40
                   shadow-2xl rounded-2xl p-8"
      >
        <img
          src={logo}
          alt="Rudrashivam Dairy"
          className="h-12 mx-auto mb-4"
        />

        <h2 className="text-2xl font-semibold text-green-900 mb-2 text-center">
          Register Yourself
        </h2>

        <p className="text-center text-gray-600 mb-6">
          Join Rudrashivam Dairy
        </p>

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full mb-3 px-4 py-2 border rounded
                     focus:outline-none focus:ring-2 focus:ring-green-900/30"
          required
        />

        <input
          type="tel"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="w-full mb-3 px-4 py-2 border rounded
                     focus:outline-none focus:ring-2 focus:ring-green-900/30"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 px-4 py-2 border rounded
                     focus:outline-none focus:ring-2 focus:ring-green-900/30"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-3 px-4 py-2 border rounded
                     focus:outline-none focus:ring-2 focus:ring-green-900/30"
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full mb-5 px-4 py-2 border rounded
                     focus:outline-none focus:ring-2 focus:ring-green-900/30"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-900 text-white py-2 rounded-lg
                     hover:bg-green-800 transition disabled:opacity-60"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="text-center text-sm text-gray-600 mt-5">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-900 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Register
