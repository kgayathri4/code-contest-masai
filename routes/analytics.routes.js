const express = require("express");
const router = express.Router();
const { readDB } = require("../utils/fileHandler");

/* 1️⃣ ALL ORDERS */
router.get("/allorders", (req, res) => {
  const db = readDB();
  const orders = [];

  db.orders.forEach(order => orders.push(order));

  res.json({ count: orders.length, orders });
});

/* 2️⃣ CANCELLED ORDERS */
router.get("/cancelled-orders", (req, res) => {
  const db = readDB();
  const cancelled = db.orders.filter(o => o.status === "cancelled");

  res.json({ count: cancelled.length, orders: cancelled });
});

/* 3️⃣ SHIPPED ORDERS */
router.get("/shipped", (req, res) => {
  const db = readDB();
  const shipped = db.orders.filter(o => o.status === "shipped");

  res.json({ count: shipped.length, orders: shipped });
});

/* 4️⃣ TOTAL REVENUE BY PRODUCT */
router.get("/total-revenue/:productId", (req, res) => {
  const db = readDB();
  const product = db.products.find(p => p.id == req.params.productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const revenue = db.orders
    .filter(o => o.productId == product.id && o.status !== "cancelled")
    .reduce((sum, o) => sum + o.quantity * product.price, 0);

  res.json({ productId: product.id, totalRevenue: revenue });
});

/* 5️⃣ OVERALL REVENUE */
router.get("/alltotalrevenue", (req, res) => {
  const db = readDB();

  const totalRevenue = db.orders
    .filter(o => o.status !== "cancelled")
    .reduce((sum, o) => {
      const product = db.products.find(p => p.id === o.productId);
      return sum + o.quantity * product.price;
    }, 0);

  res.json({ totalRevenue });
});

module.exports = router;
