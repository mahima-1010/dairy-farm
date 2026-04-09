import { useState, useEffect } from "react";

// images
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

const DairyProducts = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const token = localStorage.getItem("token");

  /* =========================
     FETCH PRODUCTS
  ========================= */
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();

      if (Array.isArray(data)) {
        const updated = data.map((p) => ({
          ...p,
          img: imageMap[p.name],
        }));
        setProducts(updated);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error("Products fetch error:", err);
      setProducts([]);
    }
  };

  /* =========================
     FETCH CART (WITH TOKEN HANDLING)
  ========================= */
  const fetchCart = async () => {
    if (!token) {
      setCart([]);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // 🔥 HANDLE INVALID TOKEN
      if (res.status === 401) {
        alert("Session expired. Please login again");
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }

      const data = await res.json();
      setCart(Array.isArray(data) ? data : []);

    } catch (err) {
      console.error("Cart fetch error:", err);
      setCart([]);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  /* =========================
     ADD TO CART (FINAL FIX)
  ========================= */
  const addToCart = async (product) => {
    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          product_id: product.id,
          quantity: 1,
        }),
      });

      // 🔥 HANDLE INVALID TOKEN
      if (res.status === 401) {
        alert("Session expired. Please login again");
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to add to cart");
        return;
      }

      fetchCart();

    } catch (err) {
      console.error("Add to cart error:", err);
    }
  };

  /* =========================
     INCREASE
  ========================= */
  const increaseQty = async (id, qty) => {
    try {
      const res = await fetch("http://localhost:5000/api/cart/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          product_id: id,
          quantity: qty + 1,
        }),
      });

      if (res.status === 401) {
        alert("Session expired. Please login again");
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }

      fetchCart();
    } catch (err) {
      console.error("Increase qty error:", err);
    }
  };

  /* =========================
     DECREASE
  ========================= */
  const decreaseQty = async (id, qty) => {
    try {
      let res;

      if (qty <= 1) {
        res = await fetch(`http://localhost:5000/api/cart/remove/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        res = await fetch("http://localhost:5000/api/cart/update", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            product_id: id,
            quantity: qty - 1,
          }),
        });
      }

      if (res.status === 401) {
        alert("Session expired. Please login again");
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }

      fetchCart();
    } catch (err) {
      console.error("Decrease qty error:", err);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-green-900 text-center mb-10">
        Our Dairy Products
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {products.map((product) => {
          const item = cart.find((i) => i.product_id === product.id);

          return (
            <div key={product.id} className="bg-white shadow p-4 rounded">
              <img
                src={product.img}
                className="h-48 w-full object-cover"
                alt={product.name}
              />

              <h2>{product.name}</h2>
              <p>₹{product.price}</p>

              {!item ? (
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-green-900 text-white py-2 mt-3 rounded hover:bg-green-800"
                >
                  Add to Cart
                </button>
              ) : (
                <div className="flex justify-center gap-4 mt-3">
                  <button onClick={() => decreaseQty(product.id, item.quantity)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQty(product.id, item.quantity)}>
                    +
                  </button>
                </div>
              )}
            </div>
          );
        })}

      </div>
    </div>
  );
};

export default DairyProducts;