import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      if (!token) {
        navigate("/login");
        return;
      }

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/orders/my-orders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (res.ok) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.error("Orders fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     STATUS STYLING HELPERS
  ========================= */

  const getOrderStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Placed":
        return "bg-blue-100 text-blue-800";
      case "Out for Delivery":
        return "bg-purple-100 text-purple-800";
      case "Delivered":
        return "bg-green-100 text-green-800";
      default:
        return "bg-red-100 text-red-800";
    }
  };

  const getPaymentStatusStyle = (status) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white px-6 py-16 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-green-900 mb-10">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="text-center text-gray-600">
          <p className="mb-4">You haven't placed any orders yet.</p>

          <button
            onClick={() => navigate("/products")}
            className="bg-green-900 text-white px-6 py-3 rounded"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border rounded-xl p-6 shadow-sm hover:shadow-md transition"
            >
              {/* TOP ROW */}
              <div className="flex justify-between mb-4">
                <div>
                  <p className="font-semibold text-lg">
                    Order #{order.id}
                  </p>

                  <p className="text-sm text-gray-500">
                    {new Date(order.created_at).toLocaleDateString()}
                  </p>
                </div>

                <span className="text-green-900 font-bold text-lg">
                  ₹{order.final_amount}
                </span>
              </div>

              {/* STATUS ROW */}
              <div className="flex justify-between items-center flex-wrap gap-3">
                
                {/* Payment Method */}
                <div className="text-sm text-gray-600">
                  Payment Method:{" "}
                  <span className="font-medium">
                    {order.payment_method}
                  </span>
                </div>

                {/* Payment Status */}
                <span
                  className={`text-sm px-3 py-1 rounded-full font-semibold ${getPaymentStatusStyle(
                    order.payment_status
                  )}`}
                >
                  Payment: {order.payment_status}
                </span>

                {/* Order Status */}
                <span
                  className={`text-sm px-3 py-1 rounded-full font-semibold ${getOrderStatusStyle(
                    order.order_status
                  )}`}
                >
                  {order.order_status}
                </span>
              </div>

              {/* BUTTON */}
              <div className="mt-5 text-right">
                <button
                  onClick={() => navigate(`/order/${order.id}`)}
                  className="bg-green-900 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition"
                >
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;