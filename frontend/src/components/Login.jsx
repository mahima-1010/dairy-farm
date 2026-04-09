import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import bg from "../assets/login-bg.avif";
import logo from "../assets/logo.webp";

function Login() {
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            identifier,
            password,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // ✅ SAVE TOKEN + USER
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/");
      window.location.reload();
    } catch (error) {
      alert("Cannot connect to server. Please start backend.");
      setLoading(false);
    }
  }

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center px-4"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm"></div>

      <form
        onSubmit={handleLogin}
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
          Login
        </h2>

        <p className="text-center text-gray-600 mb-6">
          Fresh • Pure • Trusted Dairy
        </p>

        <input
          type="text"
          placeholder="Email or Mobile"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded
                     focus:outline-none focus:ring-2 focus:ring-green-900/30"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 px-4 py-2 border rounded
                     focus:outline-none focus:ring-2 focus:ring-green-900/30"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-900 text-white py-2 rounded-lg
                     hover:bg-green-800 transition disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-sm text-gray-600 mt-5">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-green-900 font-semibold hover:underline"
          >
            Register yourself
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
