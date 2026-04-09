import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch(`${import.meta.env.VITE_API_URL}/api/orders/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setOrder(data.order);
        setItems(data.items);
        setAddress(data.address);
        setLoading(false);
      });
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading order...
      </div>
    );
  }

  /* =========================
     🔥 NEW TIMELINE LOGIC
  ========================= */

  const steps = [
    "Order Placed",
    "Payment",
    "Out for Delivery",
    "Delivered",
  ];

  const getCurrentStep = () => {
    if (order.order_status === "Delivered") return 3;
    if (order.order_status === "Out for Delivery") return 2;

    if (order.payment_status === "Paid") return 1;

    return 0; // only placed
  };

  const currentStep = getCurrentStep();

  return (
    <div className="min-h-screen bg-white px-6 py-16 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-green-900 mb-8">
        Order #{order.id}
      </h1>

      {/* 🔥 TIMELINE */}
      <div className="mb-12">
        <div className="flex justify-between items-center relative">

          {/* LINE */}
          <div className="absolute top-4 left-0 w-full h-1 bg-gray-300"></div>

          {steps.map((step, index) => {
            const completed = index <= currentStep;

            return (
              <div key={index} className="flex-1 text-center relative z-10">
                
                {/* CIRCLE */}
                <div
                  className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center text-white font-bold
                  ${completed ? "bg-green-600" : "bg-gray-300"}`}
                >
                  {completed ? "✓" : ""}
                </div>

                {/* LABEL */}
                <p
                  className={`mt-2 text-sm ${
                    completed
                      ? "text-green-700 font-semibold"
                      : "text-gray-400"
                  }`}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ORDER INFO */}
      <div className="mb-8 border p-4 rounded-lg bg-gray-50">
        <p>Date: {new Date(order.created_at).toLocaleDateString()}</p>

        <p>
          Order Status:{" "}
          <span className="font-semibold text-green-800">
            {order.order_status}
          </span>
        </p>

        <p>
          Payment Method:{" "}
          <span className="font-medium">{order.payment_method}</span>
        </p>

        <p>
          Payment Status:{" "}
          <span
            className={`font-semibold ${
              order.payment_status === "Paid"
                ? "text-green-700"
                : "text-yellow-600"
            }`}
          >
            {order.payment_status}
          </span>
        </p>
      </div>

      {/* ITEMS */}
      <div className="mb-8">
        <h2 className="font-semibold mb-4">Items</h2>

        {items.map((item, index) => (
          <div key={index} className="flex justify-between border-b py-2">
            <span>
              {item.name} × {item.quantity}
            </span>

            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
      </div>

      {/* ADDRESS */}
      {address && (
        <div className="mb-8 border p-4 rounded-lg">
          <h2 className="font-semibold mb-2">Delivery Address</h2>

          <p>{address.full_name}</p>
          <p>{address.address_line}</p>
          <p>
            {address.city}, {address.state}
          </p>
          <p>{address.pincode}</p>
        </div>
      )}

      {/* TOTAL */}
      <div className="border p-4 rounded-lg bg-gray-50">
        <div className="flex justify-between mb-2">
          <span>Delivery</span>
          <span>₹{order.delivery_charge || 0}</span>
        </div>

        <div className="flex justify-between font-bold text-green-900">
          <span>Total</span>
          <span>₹{order.final_amount}</span>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;