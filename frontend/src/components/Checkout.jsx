import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DELIVERY_CHARGE = 40;

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);

  // 🔥 NEW STATES
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState(null);
  const [processingPayment, setProcessingPayment] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  /* =========================
     LOAD CART + ADDRESSES
  ========================= */
  useEffect(() => {
    fetchCart();
    fetchAddresses();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setCartItems(data);
      }
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  const fetchAddresses = async () => {
    try {
      if (!token) {
        navigate("/login");
        return;
      }

      const res = await fetch(
        "http://localhost:5000/api/address/my-addresses",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (res.ok) {
        if (data.length === 0) {
          alert("Please add a delivery address before checkout.");
          navigate("/account");
          return;
        }

        setAddresses(data);
        setSelectedAddress(String(data[0].id));
      }
    } catch (error) {
      console.error("Address fetch error:", error);
    }
  };

  /* =========================
     PRICE CALCULATION
  ========================= */

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const delivery = subtotal >= 1000 ? 0 : DELIVERY_CHARGE;
  const total = subtotal + delivery;

  /* =========================
     PAYMENT MODAL
  ========================= */

  const openFakePayment = (orderId) => {
    setCurrentOrderId(orderId);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = async () => {
    try {
      setProcessingPayment(true);

      // simulate delay (real payment feel)
      setTimeout(async () => {
        const res = await fetch(
          "http://localhost:5000/api/payment/verify-payment",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              order_id: currentOrderId,
              payment_id: "demo_" + Date.now(),
            }),
          }
        );

        const data = await res.json();

        if (data.success) {
          setShowPaymentModal(false);
          alert("Payment Successful ✅");
          navigate(`/order-success/${currentOrderId}`);
        } else {
          alert("Payment verification failed");
        }

        setProcessingPayment(false);
      }, 1500);

    } catch (err) {
      console.error(err);
      setProcessingPayment(false);
    }
  };

  /* =========================
     PLACE ORDER
  ========================= */

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    if (!selectedAddress) {
      alert("Please select address");
      return;
    }

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "http://localhost:5000/api/orders/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            discount: 0,
            deliveryCharge: delivery,
            finalAmount: total,
            paymentMethod,
            addressId: Number(selectedAddress),
          }),
        }
      );

      const data = await res.json();

      if (res.ok && data.success) {
        if (paymentMethod === "COD") {
          alert("Order placed successfully (COD)");
          navigate(`/order-success/${data.orderId}`);
        } else {
          openFakePayment(data.orderId);
        }
      } else {
        alert(data.message || "Order failed");
      }

    } catch (error) {
      console.error("Order error:", error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white px-6 py-16 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-green-900 mb-10">
        Checkout
      </h1>

      {/* CART ITEMS */}
      <div className="mb-10">
        <h2 className="font-semibold text-lg mb-4">Items</h2>

        {cartItems.map((item) => (
          <div
            key={item.product_id}
            className="flex justify-between border-b py-3"
          >
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
      </div>

      {/* ADDRESS */}
      <div className="mb-10">
        <h2 className="font-semibold text-lg mb-4">
          Select Delivery Address
        </h2>

        {addresses.map((addr) => (
          <div key={addr.id} className="mb-3 flex items-start">
            <input
              type="radio"
              name="address"
              value={addr.id}
              checked={Number(selectedAddress) === addr.id}
              onChange={() => setSelectedAddress(String(addr.id))}
            />

            <span className="ml-3">
              <strong>{addr.full_name}</strong>,{" "}
              {addr.address_line}, {addr.city}, {addr.state} - {addr.pincode}
            </span>
          </div>
        ))}
      </div>

      {/* PAYMENT */}
      <div className="mb-10">
        <h2 className="font-semibold text-lg mb-2">
          Payment Method
        </h2>

        <p className="text-sm text-gray-500 mb-3">
          UPI/Card payments are simulated for demo purposes.
        </p>

        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="COD">Cash on Delivery</option>
          <option value="UPI">UPI (Demo)</option>
          <option value="Card">Card (Demo)</option>
        </select>
      </div>

      {/* SUMMARY */}
      <div className="bg-gray-50 p-6 rounded-lg shadow mb-6">
        <div className="flex justify-between mb-2">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>

        <div className="flex justify-between mb-2">
          <span>Delivery</span>
          <span>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
        </div>

        <div className="border-t pt-3 flex justify-between font-bold text-green-900">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>

      {/* BUTTON */}
      <button
        onClick={handlePlaceOrder}
        disabled={loading || cartItems.length === 0}
        className="bg-green-900 text-white px-6 py-3 rounded-lg w-full disabled:opacity-50"
      >
        {loading ? "Processing..." : "Place Order"}
      </button>

      {/* PAYMENT MODAL */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl w-80 shadow-lg">

            <h2 className="text-xl font-bold text-green-900 mb-4 text-center">
              Demo Payment Gateway
            </h2>

            <p className="text-center mb-4">
              Pay <strong>₹{total}</strong>
            </p>

            <button
              onClick={handlePaymentSuccess}
              disabled={processingPayment}
              className="w-full bg-green-900 text-white py-2 rounded-lg mb-3"
            >
              {processingPayment ? "Processing..." : "Pay Now"}
            </button>

            <button
              onClick={() => setShowPaymentModal(false)}
              className="w-full border py-2 rounded-lg"
            >
              Cancel
            </button>

          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;