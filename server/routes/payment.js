import express from "express";
import db from "../config/db.js";

const router = express.Router();

/* =========================
   VERIFY PAYMENT
========================= */

router.post("/verify-payment", async (req, res) => {
  const { order_id, payment_id } = req.body;

  try {
    // ✅ Update payment + order status
    await db.query(
      `UPDATE orders 
       SET payment_status = 'Paid',
           order_status = 'Placed',
           payment_id = ?
       WHERE id = ?`,
      [payment_id, order_id]
    );

    console.log("✅ Payment verified for order:", order_id);

    res.json({
      success: true,
      message: "Payment verified successfully",
    });
  } catch (err) {
    console.error("❌ Payment verification error:", err);

    res.status(500).json({
      success: false,
      message: "Payment verification failed",
    });
  }
});

export default router;