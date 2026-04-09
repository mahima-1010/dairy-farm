import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f6fbf7"
      }}
    >
      <div
        style={{
          width: "380px",
          padding: "35px",
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          border: "1px solid #e6f2ea"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#1f7a4c",
            fontWeight: "600"
          }}
        >
          Rudrashivam Admin
        </h2>

        <input
          type="text"
          placeholder="Admin Email"
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border: "1px solid #d9e8df",
            borderRadius: "6px",
            outline: "none"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            border: "1px solid #d9e8df",
            borderRadius: "6px",
            outline: "none"
          }}
        />

        <button
          onClick={() => navigate("/admin/dashboard")}
          style={{
            width: "100%",
            padding: "12px",
            background: "#1f7a4c",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            cursor: "pointer",
            transition: "0.2s"
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default AdminLogin;