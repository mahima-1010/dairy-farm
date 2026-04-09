import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const { id } = useParams();   // 🔥 Get real order ID from URL

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-green-50 p-10 rounded-2xl shadow-lg text-center max-w-md"
      >
        <div className="text-5xl mb-4">✅</div>

        <h1 className="text-2xl font-bold text-green-900 mb-4">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-700 mb-2">
          Thank you for shopping with Rudrashivam Dairy.
        </p>

        <p className="text-gray-600 mb-6">
          Your Order ID:{" "}
          <span className="font-semibold text-green-900">
            #{id}
          </span>
        </p>

        <button
          onClick={() => navigate("/products")}
          className="bg-green-900 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition"
        >
          Continue Shopping
        </button>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;