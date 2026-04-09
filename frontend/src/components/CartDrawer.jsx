import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CartDrawer = ({ isOpen, onClose }) => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  /* =========================
     FETCH CART FROM BACKEND
  ========================= */
  const fetchCart = async () => {
    if (!token) return;

    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (Array.isArray(data)) {
        setCartItems(data);
      } else if (data.items) {
        setCartItems(data.items);
      } else {
        setCartItems([]);
      }
    } catch (err) {
      console.error("Cart fetch error:", err);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchCart();
    }
  }, [isOpen]);

  /* =========================
     INCREASE QUANTITY
  ========================= */
  const increaseQty = async (product_id, qty) => {
    await fetch("http://localhost:5000/api/cart/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        product_id,
        quantity: qty + 1,
      }),
    });

    fetchCart();
  };

  /* =========================
     DECREASE QUANTITY
  ========================= */
  const decreaseQty = async (product_id, qty) => {
    if (qty <= 1) {
      await fetch(`http://localhost:5000/api/cart/remove/${product_id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } else {
      await fetch("http://localhost:5000/api/cart/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          product_id,
          quantity: qty - 1,
        }),
      });
    }

    fetchCart();
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* OVERLAY */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />

          {/* DRAWER */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 right-0 w-full sm:w-[400px] h-full bg-white shadow-xl z-50 flex flex-col"
          >

            {/* HEADER */}
            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-xl font-semibold text-green-900">
                Your Cart
              </h2>
              <button onClick={onClose} className="text-xl">
                ✕
              </button>
            </div>

            {/* CART ITEMS */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">

              {cartItems.length === 0 ? (
                <p className="text-gray-600 text-center">
                  Cart is empty
                </p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.product_id}
                    className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
                  >
                    <div>
                      <h3 className="font-medium text-green-900 text-sm">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        ₹{item.price}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">

                      <button
                        onClick={() =>
                          decreaseQty(item.product_id, item.quantity)
                        }
                        className="px-2 bg-gray-200 rounded"
                      >
                        -
                      </button>

                      <span className="text-sm">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQty(item.product_id, item.quantity)
                        }
                        className="px-2 bg-green-900 text-white rounded"
                      >
                        +
                      </button>

                    </div>
                  </div>
                ))
              )}

            </div>

            {/* FOOTER */}
            {cartItems.length > 0 && (
              <div className="p-5 border-t">
                <div className="flex justify-between font-semibold text-green-900 mb-4">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    navigate("/cart");
                  }}
                  className="w-full bg-green-900 text-white py-3 rounded-lg hover:bg-green-800 transition"
                >
                  View Full Cart
                </button>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;