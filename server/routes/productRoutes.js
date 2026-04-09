import express from "express";
import { getProducts } from "../controllers/productController.js";

const router = express.Router();

/* =========================
   PRODUCTS
========================= */
router.get("/", getProducts);

export default router;