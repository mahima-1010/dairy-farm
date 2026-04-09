import { Outlet, Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTachometerAlt, FaBoxOpen, FaShoppingCart } from "react-icons/fa";

function AdminLayout() {

  const location = useLocation();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f6fbf7" }}>

      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "white",
          borderRight: "1px solid #e6f2ea",
          padding: "30px"
        }}
      >
        <h2
          style={{
            color: "#1f7a4c",
            marginBottom: "40px",
            fontWeight: "600"
          }}
        >
          Rudrashivam Admin
        </h2>

        <SidebarItem
          to="/admin/dashboard"
          label="Dashboard"
          icon={<FaTachometerAlt />}
          active={location.pathname === "/admin/dashboard"}
        />

        <SidebarItem
          to="/admin/products"
          label="Products"
          icon={<FaBoxOpen />}
          active={location.pathname === "/admin/products"}
        />

        <SidebarItem
          to="/admin/orders"
          label="Orders"
          icon={<FaShoppingCart />}
          active={location.pathname === "/admin/orders"}
        />

      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "40px" }}>
        <Outlet />
      </div>

    </div>
  );
}

function SidebarItem({ to, label, icon, active }) {
  return (
    <Link to={to} style={{ textDecoration: "none" }}>
      <motion.div
        whileHover={{ scale: 1.05, x: 6 }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "12px 16px",
          marginBottom: "12px",
          borderRadius: "8px",
          background: active ? "#1f7a4c" : "transparent",
          color: active ? "white" : "#333",
          fontWeight: "500",
          cursor: "pointer"
        }}
      >
        {icon}
        {label}
      </motion.div>
    </Link>
  );
}

export default AdminLayout;