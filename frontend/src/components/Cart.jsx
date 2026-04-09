import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

/* =========================
   IMPORT PRODUCT IMAGES
========================= */

import cowMilk from "../assets/dairy-products/cow-milk.avif";
import buffaloMilk from "../assets/dairy-products/buffalo-milk.avif";
import a2Milk from "../assets/dairy-products/a2-milk.avif";
import curd from "../assets/dairy-products/curd.jpg";
import buttermilk from "../assets/dairy-products/buttermilk.jpg";
import flavoredButtermilk from "../assets/dairy-products/flavoured-buttermilk.jpg";
import ghee from "../assets/dairy-products/ghee.webp";
import butter from "../assets/dairy-products/butter.avif";
import paneer from "../assets/dairy-products/paneer.webp";
import mozzarella from "../assets/dairy-products/mozzarella.jpg";
import cheddar from "../assets/dairy-products/cheddar.avif";
import processedCheese from "../assets/dairy-products/chees-slice.webp";

/* =========================
   IMAGE MAP
========================= */

const imageMap = {
  "Fresh Cow Milk": cowMilk,
  "Buffalo Milk": buffaloMilk,
  "Organic A2 Milk": a2Milk,
  "Curd (Dahi)": curd,
  "Buttermilk": buttermilk,
  "Flavored Buttermilk": flavoredButtermilk,
  "Desi Ghee": ghee,
  "White Butter": butter,
  "Paneer": paneer,
  "Mozzarella Cheese": mozzarella,
  "Cheddar Cheese": cheddar,
  "Processed Cheese": processedCheese,
};

const DELIVERY_CHARGE = 40;

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  /* =========================
     FETCH CART
  ========================= */

  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setCartItems(data);

    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  /* =========================
     UPDATE QUANTITY
  ========================= */

  const increaseQty = async (product_id, currentQty) => {
    await fetch("http://localhost:5000/api/cart/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        product_id,
        quantity: currentQty + 1,
      }),
    });

    fetchCart();
  };

  const decreaseQty = async (product_id, currentQty) => {

    if (currentQty <= 1) {
      removeItem(product_id);
      return;
    }

    await fetch("http://localhost:5000/api/cart/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        product_id,
        quantity: currentQty - 1,
      }),
    });

    fetchCart();
  };

  /* =========================
     REMOVE ITEM
  ========================= */

  const removeItem = async (product_id) => {

    await fetch(
      `http://localhost:5000/api/cart/remove/${product_id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchCart();
  };

  /* =========================
     CALCULATIONS
  ========================= */

  const calculateSubtotal = () => {
    return cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
  };

  const applyCoupon = () => {

    if (coupon === "SAVE10") {
      setDiscountPercent(10);
      setCouponError("");
    }
    else if (coupon === "FRESH20") {
      setDiscountPercent(20);
      setCouponError("");
    }
    else {
      setDiscountPercent(0);
      setCouponError("Invalid coupon code");
    }

  };

  const subtotal = calculateSubtotal();
  const discountAmount = (subtotal * discountPercent) / 100;

  const delivery =
    subtotal - discountAmount >= 1000 ? 0 : DELIVERY_CHARGE;

  const total = subtotal - discountAmount + delivery;

  const handleCheckout = () => {

    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    navigate("/checkout");
  };

  return (
    <div className="bg-white min-h-screen">

      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-green-900"
        >
          Your Cart
        </motion.h1>
      </section>

      {cartItems.length === 0 ? (

        <p className="text-center text-gray-600">
          Your cart is empty.
        </p>

      ) : (

        <section className="max-w-7xl mx-auto px-6 pb-24 grid lg:grid-cols-3 gap-12">

          {/* CART ITEMS */}

          <div className="lg:col-span-2 space-y-6">

            {cartItems.map((item) => (

              <div
                key={item.product_id}
                className="grid grid-cols-1 sm:grid-cols-4 items-center gap-6 bg-gray-50 rounded-xl p-6 shadow-sm"
              >

                <div className="flex items-center gap-4">

                  <img
                    src={imageMap[item.name]}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div>
                    <h3 className="font-semibold text-green-900">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-600">
                      ₹{item.price}
                    </p>
                  </div>

                </div>

                <div className="flex items-center justify-center gap-3">

                  <button
                    onClick={() =>
                      decreaseQty(item.product_id, item.quantity)
                    }
                    className="px-3 py-1 bg-gray-200 rounded"
                  >
                    -
                  </button>

                  <span className="font-semibold text-lg">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQty(item.product_id, item.quantity)
                    }
                    className="px-3 py-1 bg-green-900 text-white rounded"
                  >
                    +
                  </button>

                </div>

                <div className="text-center font-semibold text-green-800 text-lg">
                  ₹{item.price * item.quantity}
                </div>

                <div className="text-center">

                  <button
                    onClick={() => removeItem(item.product_id)}
                    className="text-red-600 hover:underline"
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* ORDER SUMMARY */}

          <div className="bg-gray-50 rounded-2xl p-6 shadow-md h-fit">

            <h2 className="text-xl font-semibold text-green-900 mb-6">
              Order Summary
            </h2>

            <div className="space-y-3 text-gray-700">

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              {discountPercent > 0 && (
                <div className="flex justify-between text-green-700">
                  <span>Discount ({discountPercent}%)</span>
                  <span>- ₹{discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery</span>
                <span>
                  {delivery === 0 ? "FREE" : `₹${delivery}`}
                </span>
              </div>

              <div className="border-t pt-3 flex justify-between font-semibold text-green-900">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

            </div>

            <button
              onClick={handleCheckout}
              className="w-full mt-6 bg-green-900 text-white py-3 rounded-lg"
            >
              Proceed to Checkout
            </button>

          </div>

        </section>

      )}

    </div>
  );
};

export default Cart;