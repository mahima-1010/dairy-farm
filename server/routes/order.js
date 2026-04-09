const express = require("express");
const router = express.Router();
const db = require("../config/db");
const verifyToken = require("../middleware/verifyToken");

/* =================================
   CREATE ORDER
================================= */

router.post("/create", verifyToken, async (req, res) => {

  const userId = req.user.id;

  const {
    discount = 0,
    deliveryCharge = 0,
    finalAmount,
    paymentMethod = "COD",
    addressId
  } = req.body;

  const connection = await db.promise().getConnection();

  try {

    await connection.beginTransaction();

    /* 1️⃣ GET CART ITEMS */

    const [cartItems] = await connection.query(
      `SELECT 
        c.product_id,
        c.quantity,
        p.price,
        p.stock,
        p.name
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?`,
      [userId]
    );

    if (cartItems.length === 0) {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    /* 2️⃣ CHECK STOCK */

    for (let item of cartItems) {

      if (item.stock < item.quantity) {

        await connection.rollback();

        return res.status(400).json({
          success: false,
          message: `Not enough stock for ${item.name}`
        });

      }

    }

    /* 3️⃣ CREATE ORDER */

    const [orderResult] = await connection.query(
      `INSERT INTO orders 
      (user_id, address_id, discount, delivery_charge, final_amount, payment_method, order_status) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        addressId,
        discount,
        deliveryCharge,
        finalAmount,
        paymentMethod,
        "Pending"
      ]
    );

    const orderId = orderResult.insertId;

    /* 4️⃣ INSERT ORDER ITEMS + REDUCE STOCK */

    for (let item of cartItems) {

      await connection.query(
        `INSERT INTO order_items 
        (order_id, product_id, quantity, price)
        VALUES (?, ?, ?, ?)`,
        [orderId, item.product_id, item.quantity, item.price]
      );

      await connection.query(
        `UPDATE products
         SET stock = stock - ?
         WHERE id = ?`,
        [item.quantity, item.product_id]
      );

    }

    /* 5️⃣ CLEAR CART */

    await connection.query(
      `DELETE FROM cart WHERE user_id = ?`,
      [userId]
    );

    await connection.commit();

    res.json({
      success: true,
      orderId: orderId,
      message: "Order placed successfully"
    });

  } catch (error) {

    await connection.rollback();

    console.error("Order error:", error);

    res.status(500).json({
      success: false,
      message: "Order failed"
    });

  } finally {

    connection.release();

  }

});


/* =================================
   GET USER ORDERS
================================= */

router.get("/my-orders", verifyToken, async (req, res) => {

  const userId = req.user.id;

  try {

    const [orders] = await db.promise().query(
      `SELECT 
        id,
        final_amount,
        payment_method,
        order_status,
        created_at
       FROM orders
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      orders
    });

  } catch (error) {

    console.error("Fetch orders error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch orders"
    });

  }

});


/* =================================
   GET ORDER DETAILS
================================= */

router.get("/:id", verifyToken, async (req, res) => {

  const userId = req.user.id;
  const orderId = req.params.id;

  try {

    const [order] = await db.promise().query(
      `SELECT *
       FROM orders
       WHERE id = ? AND user_id = ?`,
      [orderId, userId]
    );

    if (order.length === 0) {

      return res.status(404).json({
        success: false,
        message: "Order not found"
      });

    }

    const [items] = await db.promise().query(
      `SELECT 
        oi.product_id,
        p.name,
        oi.quantity,
        oi.price
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [orderId]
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
      message: "Failed to fetch order details"
    });

  }

});


/* =================================
   ADMIN - GET ALL ORDERS
================================= */

router.get("/admin/all", async (req, res) => {

  try {

    const [orders] = await db.promise().query(
      `SELECT 
        o.id,
        u.name AS customer,
        o.final_amount,
        o.payment_method,
        o.order_status,
        o.created_at
       FROM orders o
       JOIN users u ON o.user_id = u.id
       ORDER BY o.created_at DESC`
    );

    res.json({
      success: true,
      orders
    });

  } catch (error) {

    console.error("Admin orders error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch orders"
    });

  }

});


/* =================================
   ADMIN - UPDATE ORDER STATUS
================================= */

router.put("/admin/status/:id", async (req, res) => {

  const orderId = req.params.id;
  const { status } = req.body;

  try {

    await db.promise().query(
      `UPDATE orders
       SET order_status = ?
       WHERE id = ?`,
      [status, orderId]
    );

    res.json({
      success: true,
      message: "Order status updated"
    });

  } catch (error) {

    console.error("Status update error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update status"
    });

  }

});

module.exports = router;