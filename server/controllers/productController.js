import db from "../config/db.js";

// Get all products
export const getProducts = async (req, res) => {
  try {
    // ✅ Using mysql2/promise → no .promise() needed
    const [products] = await db.query("SELECT * FROM products");

    // ✅ Send response
    res.status(200).json(products);

  } catch (error) {
    console.error("Products fetch error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching products"
    });
  }
};