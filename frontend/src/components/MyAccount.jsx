import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import bg from "../assets/login-bg.avif"
import logo from "../assets/logo.webp"

function MyAccount() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [addresses, setAddresses] = useState([])
  const [loading, setLoading] = useState(true)

  const [form, setForm] = useState({
    full_name: "",
    address_line: "",
    city: "",
    state: "",
    pincode: "",
  })

  useEffect(() => {
    const token = localStorage.getItem("token")

    if (!token) {
      navigate("/login")
      return
    }

    fetch(`${import.meta.env.VITE_API_URL}/api/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setUser(data.user)
        setLoading(false)
      })

    fetchAddresses()
  }, [navigate])

  const fetchAddresses = async () => {
    const token = localStorage.getItem("token")

    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/api/address/my-addresses`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    )

    if (res.ok) {
      const data = await res.json()
      setAddresses(data)
    }
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleAddAddress = async (e) => {
    e.preventDefault()

    const token = localStorage.getItem("token")

    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/api/address/add`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      }
    )

    if (res.ok) {
      setForm({
        full_name: "",
        address_line: "",
        city: "",
        state: "",
        pincode: "",
      })
      fetchAddresses()
    }
  }

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token")

    await fetch(
      `${import.meta.env.VITE_API_URL}/api/address/delete/${id}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      }
    )

    fetchAddresses()
  }

  function handleLogout() {
    localStorage.removeItem("token")
    navigate("/login")
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    )
  }

  return (
    <div
      className="relative min-h-screen bg-cover bg-center px-4 py-12"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm"></div>

      <div className="relative z-10 max-w-3xl mx-auto space-y-8">

        {/* PROFILE CARD */}
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-2xl rounded-2xl p-8">
          <img src={logo} alt="Logo" className="h-12 mx-auto mb-4" />

          <h2 className="text-2xl font-semibold text-green-900 text-center mb-6">
            My Account
          </h2>

          <div className="space-y-3 text-gray-700 mb-6">
            <div className="flex justify-between">
              <span>Name</span>
              <span>{user.name}</span>
            </div>
            <div className="flex justify-between">
              <span>Email</span>
              <span>{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span>Mobile</span>
              <span>{user.mobile}</span>
            </div>
          </div>

          {/* ⭐ MY ORDERS BUTTON */}
          <button
            onClick={() => navigate("/my-orders")}
            className="w-full bg-green-900 text-white py-2 rounded-lg mb-3"
          >
            My Orders
          </button>

          <button
            onClick={handleLogout}
            className="w-full bg-red-600 text-white py-2 rounded-lg"
          >
            Logout
          </button>
        </div>

        {/* ADD ADDRESS CARD */}
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-green-900 mb-4">
            Add New Address
          </h3>

          <form onSubmit={handleAddAddress} className="grid gap-3">
            <input name="full_name" placeholder="Full Name"
              value={form.full_name} onChange={handleChange}
              required className="border px-3 py-2 rounded" />

            <input name="address_line" placeholder="Address Line"
              value={form.address_line} onChange={handleChange}
              required className="border px-3 py-2 rounded" />

            <input name="city" placeholder="City"
              value={form.city} onChange={handleChange}
              required className="border px-3 py-2 rounded" />

            <input name="state" placeholder="State"
              value={form.state} onChange={handleChange}
              required className="border px-3 py-2 rounded" />

            <input name="pincode" placeholder="Pincode"
              value={form.pincode} onChange={handleChange}
              required className="border px-3 py-2 rounded" />

            <button className="bg-green-900 text-white py-2 rounded">
              Add Address
            </button>
          </form>
        </div>

        {/* SAVED ADDRESSES */}
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-green-900 mb-4">
            Saved Addresses
          </h3>

          {addresses.length === 0 ? (
            <p>No addresses saved yet.</p>
          ) : (
            addresses.map(addr => (
              <div key={addr.id}
                   className="border rounded-lg p-3 mb-3 flex justify-between">
                <div>
                  <p className="font-medium">{addr.full_name}</p>
                  <p>{addr.address_line}</p>
                  <p>{addr.city}, {addr.state}</p>
                  <p>{addr.pincode}</p>
                </div>

                <button
                  onClick={() => handleDelete(addr.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default MyAccount