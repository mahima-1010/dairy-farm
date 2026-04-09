import express from "express";
import db from "../config/db.js";
import jwt from "jsonwebtoken";
import multer from "multer";

const router = express.Router();

/* =========================
   MULTER CONFIG
========================= */

const storage = multer.diskStorage({

  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  }

});

const upload = multer({ storage });

/* =========================
   ADMIN LOGIN
========================= */

router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  try {

    const [rows] = await db.query(
      "SELECT id,email,password FROM admins WHERE email = ? AND password = ?",
      [email, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    const admin = rows[0];

    const token = jwt.sign(
      { adminId: admin.id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      token,
      admin: {
        id: admin.id,
        email: admin.email
      }
    });

  } catch (error) {

    console.error("Admin login error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }

});


/* =========================
   GET ALL PRODUCTS
========================= */

router.get("/products", async (req, res) => {

  try {

    const [products] = await db.query(
      `SELECT 
        id,
        name,
        price,
        stock,
        category,
        image,
        description,
        created_at
       FROM products
       ORDER BY id ASC`
    );

    res.json({
      success: true,
      products
    });

  } catch (error) {

    console.error("Fetch products error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }

});


/* =========================
   ADD PRODUCT (IMAGE UPLOAD)
========================= */

router.post("/products", upload.single("image"), async (req, res) => {

  const { name, price, stock, category, description } = req.body;

  const image = req.file ? req.file.filename : "";

  try {

    const [result] = await db.query(
      `INSERT INTO products 
      (name, price, stock, image, category, description)
      VALUES (?, ?, ?, ?, ?, ?)`,

      [name, price, stock, image, category, description || ""]
    );

    res.json({
      success: true,
      productId: result.insertId
    });

  } catch (error) {

    console.error("Add product error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }

});


/* =========================
   UPDATE PRODUCT
========================= */

router.put("/products/:id", upload.single("image"), async (req, res) => {

  const { id } = req.params;

  const { name, price, stock, category, description } = req.body;

  const image = req.file ? req.file.filename : req.body.image;

  try {

    await db.query(
      `UPDATE products
       SET name=?, price=?, stock=?, image=?, category=?, description=?
       WHERE id=?`,

      [name, price, stock, image, category, description || "", id]
    );

    res.json({
      success: true,
      message: "Product updated"
    });

  } catch (error) {

    console.error("Update product error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }

});


/* =========================
   DELETE PRODUCT
========================= */

router.delete("/products/:id", async (req, res) => {

  const { id } = req.params;

  try {

    await db.query(
      "DELETE FROM products WHERE id = ?",
      [id]
    );

    res.json({
      success: true,
      message: "Product deleted"
    });

  } catch (error) {

    console.error("Delete product error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }

});


/* =========================
   GET ALL ORDERS
========================= */

router.get("/orders", async (req, res) => {

  try {

    const [orders] = await db.query(
      `SELECT 
        id,
        user_id,
        final_amount,
        payment_method,
        payment_status,
        order_status,
        created_at
       FROM orders
       ORDER BY created_at DESC`
    );

    res.json({
      success: true,
      orders
    });

  } catch (error) {

    console.error("Fetch orders error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }

});


/* =========================
   GET ORDER DETAILS
========================= */

router.get("/orders/:id", async (req, res) => {

  const { id } = req.params;

  try {

    const [order] = await db.query(
      "SELECT * FROM orders WHERE id = ?",
      [id]
    );

    if (order.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    const [items] = await db.query(
      `SELECT 
        oi.product_id,
        p.name,
        oi.quantity,
        oi.price
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [id]
    );

    res.json({
      success: true,
      order: order[0],
      items
    });

  } catch (error) {

    console.error("Order details error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }

});


/* =========================
   UPDATE ORDER STATUS
========================= */

router.put("/orders/status", async (req, res) => {

  const { orderId, status } = req.body;

  try {

    await db.query(
      "UPDATE orders SET order_status = ? WHERE id = ?",
      [status, orderId]
    );

    res.json({
      success: true,
      message: "Order status updated"
    });

  } catch (error) {

    console.error("Update order status error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }

});


/* =========================
   🔥 ADMIN DASHBOARD STATS (NEW)
========================= */

router.get("/stats", async (req, res) => {

  try {

    const [orders] = await db.query(
      "SELECT COUNT(*) AS totalOrders FROM orders"
    );

    const [revenue] = await db.query(
      "SELECT SUM(final_amount) AS totalRevenue FROM orders"
    );

    const [products] = await db.query(
      "SELECT COUNT(*) AS totalProducts FROM products"
    );

    const [users] = await db.query(
      "SELECT COUNT(*) AS totalUsers FROM users"
    );

    res.json({
      totalOrders: orders[0].totalOrders,
      totalRevenue: revenue[0].totalRevenue || 0,
      totalProducts: products[0].totalProducts,
      totalUsers: users[0].totalUsers
    });

  } catch (error) {

    console.error("Stats error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch stats"
    });

  }

});

export default router;