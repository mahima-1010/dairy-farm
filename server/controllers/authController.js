import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

/* =========================
   REGISTER USER
========================= */
export const registerUser = async (req, res) => {
  try {
    console.log("🔥 Register API hit");

    const { fullName, email, mobile, password } = req.body;

    if (!fullName || !email || !mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // ✅ CHECK EXISTING USER
    const [existing] = await db.query(
      "SELECT id FROM users WHERE email = ? OR mobile = ?",
      [email, mobile]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email or mobile already registered"
      });
    }

    // ✅ HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ INSERT USER
    await db.query(
      "INSERT INTO users (full_name, email, mobile, PASSWORD) VALUES (?, ?, ?, ?)",
      [fullName, email, mobile, hashedPassword]
    );

    console.log("✅ User registered successfully");

    return res.status(201).json({
      success: true,
      message: "User registered successfully"
    });

  } catch (error) {
    console.error("Register error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

/* =========================
   LOGIN USER
========================= */
export const loginUser = async (req, res) => {
  try {
    console.log("LOGIN REQUEST RECEIVED:", req.body);

    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const [result] = await db.query(
      "SELECT id, full_name, email, mobile, PASSWORD FROM users WHERE email = ? OR mobile = ? LIMIT 1",
      [identifier, identifier]
    );

    if (result.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/mobile or password"
      });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(password, user.PASSWORD);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/mobile or password"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        name: user.full_name,
        email: user.email,
        mobile: user.mobile
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.full_name,
        email: user.email,
        mobile: user.mobile
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed"
    });
  }
};

/* =========================
   GET PROFILE
========================= */
export const getProfile = (req, res) => {
  return res.json({
    success: true,
    user: req.user
  });
};