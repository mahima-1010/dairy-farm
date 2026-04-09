import express from "express";
import db from "../config/db.js";
import jwt from "jsonwebtoken";

const router = express.Router();

/* TOKEN VERIFY */
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

/* =========================
   ADD ADDRESS
========================= */
router.post("/add", verifyToken, async (req, res) => {
  try {
    console.log("🔥 Add Address API hit");

    const { full_name, phone, address_line, city, state, pincode } = req.body;
    const userId = req.user.id;

    const query = `
      INSERT INTO addresses 
      (user_id, full_name, phone, address_line, city, state, pincode)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(query, [
      userId,
      full_name,
      phone,
      address_line,
      city,
      state,
      pincode,
    ]);

    return res.status(201).json({
      success: true,
      addressId: result.insertId,
    });

  } catch (err) {
    console.error("Insert error:", err);

    return res.status(500).json({
      success: false,
      message: "Insert failed",
    });
  }
});

/* =========================
   GET ADDRESSES
========================= */
router.get("/my-addresses", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const [result] = await db.query(
      "SELECT * FROM addresses WHERE user_id = ?",
      [userId]
    );

    return res.json(result);

  } catch (err) {
    console.error("Fetch error:", err);

    return res.status(500).json({
      message: "Fetch failed",
    });
  }
});

/* =========================
   DELETE ADDRESS
========================= */
router.delete("/delete/:id", verifyToken, async (req, res) => {
  try {
    const addressId = req.params.id;
    const userId = req.user.id;

    await db.query(
      "DELETE FROM addresses WHERE id = ? AND user_id = ?",
      [addressId, userId]
    );

    return res.json({ success: true });

  } catch (err) {
    console.error("DELETE ERROR:", err);

    return res.status(500).json({
      message: "Delete failed",
    });
  }
});

export default router;