import express from "express";
import db from "../config/db.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/* =========================
   CREATE ORDER
========================= */

router.post("/create", authMiddleware, async (req, res) => {
  const {
    discount,
    deliveryCharge,
    finalAmount,
    paymentMethod,
    addressId,
  } = req.body;

  const userId = req.user.id;

  if (!addressId) {
    return res.status(400).json({ message: "Address not selected" });
  }

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    /* 1️⃣ Fetch cart items */
    const [cartItems] = await connection.query(
      `SELECT c.product_id AS id, c.quantity, p.price, p.name, p.stock
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?`,
      [userId]
    );

    if (cartItems.length === 0) {
      await connection.rollback();
      return res.status(400).json({ message: "Cart is empty" });
    }

    /* 2️⃣ Fetch address */
    const [addressResult] = await connection.query(
      "SELECT * FROM addresses WHERE id = ? AND user_id = ?",
      [addressId, userId]
    );

    if (addressResult.length === 0) {
      await connection.rollback();
      return res.status(400).json({ message: "Invalid address" });
    }

    const address = addressResult[0];

    /* 3️⃣ Check stock */
    for (let item of cartItems) {
      if (item.stock < item.quantity) {
        await connection.rollback();
        return res.status(400).json({
          message: `Insufficient stock for ${item.name}`,
        });
      }
    }

    /* 4️⃣ ✅ FIXED PAYMENT + ORDER STATUS */

    // 🔥 Payment Status Logic
    const paymentStatus =
      paymentMethod === "COD" ? "Pending" : "Paid";

    // 🔥 Order Status (always placed after order creation)
    const orderStatus = "Placed";

    /* 5️⃣ Create order */
    const [orderResult] = await connection.query(
      `INSERT INTO orders 
      (user_id, address_id, full_name, address_line, city, state, pincode,
       total_amount, discount, delivery_charge, final_amount, payment_method, payment_status, order_status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        addressId,
        address.full_name,
        address.address_line,
        address.city,
        address.state,
        address.pincode,
        finalAmount,
        discount || 0,
        deliveryCharge || 0,
        finalAmount,
        paymentMethod || "COD",
        paymentStatus,
        orderStatus,
      ]
    );

    const orderId = orderResult.insertId;

    /* 6️⃣ Insert order items + reduce stock */
    for (let item of cartItems) {
      await connection.query(
        `INSERT INTO order_items 
         (order_id, product_id, quantity, price)
         VALUES (?, ?, ?, ?)`,
        [orderId, item.id, item.quantity, item.price]
      );

      const [updateResult] = await connection.query(
        `UPDATE products 
         SET stock = stock - ?
         WHERE id = ? AND stock >= ?`,
        [item.quantity, item.id, item.quantity]
      );

      if (updateResult.affectedRows === 0) {
        await connection.rollback();
        return res.status(400).json({
          message: `Stock update failed for ${item.name}`,
        });
      }
    }

    /* 7️⃣ Clear cart */
    await connection.query(
      "DELETE FROM cart WHERE user_id = ?",
      [userId]
    );

    await connection.commit();

    res.json({
      success: true,
      orderId: orderId,
      message: "Order placed successfully",
    });

  } catch (error) {
    await connection.rollback();

    console.error("Order error:", error);

    res.status(500).json({
      message: "Order failed",
    });

  } finally {
    connection.release();
  }
});

/* =========================
   GET MY ORDERS (Customer)
========================= */

router.get("/my-orders", authMiddleware, async (req, res) => {
  const userId = req.user.id;

  try {
    const [orders] = await db.query(
      `SELECT 
        id,
        final_amount,
        payment_method,
        payment_status,
        order_status,
        created_at
       FROM orders
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      orders,
    });

  } catch (error) {
    console.error("Fetch user orders error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

/* =========================
   GET ORDER DETAILS (Customer)
========================= */

router.get("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const [order] = await db.query(
      "SELECT * FROM orders WHERE id = ? AND user_id = ?",
      [id, userId]
    );

    if (order.length === 0) {
      return res.status(404).json({
        message: "Order not found",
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
      items,
    });

  } catch (error) {
    console.error("Order details error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

/* =========================
   ADMIN - GET ALL ORDERS
========================= */

router.get("/admin/all", async (req, res) => {
  try {
    const [orders] = await db.query(
      `SELECT 
        o.id,
        u.full_name AS customer,
        o.final_amount,
        o.order_status,
        o.payment_method,
        o.created_at
       FROM orders o
       JOIN users u ON o.user_id = u.id
       ORDER BY o.created_at DESC`
    );

    res.json({
      success: true,
      orders,
    });

  } catch (error) {
    console.error("Admin fetch orders error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

/* =========================
   ADMIN - UPDATE ORDER STATUS
========================= */

router.put("/admin/status/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    await db.query(
      "UPDATE orders SET order_status = ? WHERE id = ?",
      [status, id]
    );

    res.json({
      success: true,
      message: "Order status updated",
    });

  } catch (error) {
    console.error("Update order status error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

export default router;