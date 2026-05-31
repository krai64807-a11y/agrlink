const express = require("express");
const { PrismaClient } = require("@prisma/client");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const prisma = new PrismaClient();
const router = express.Router();

/* ==========================
   PLACE ORDER (Buyer)
========================== */
router.post("/", protect, authorize(["buyer"]), async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // 🔥 Find product to get farmerId
    const product = await prisma.product.findUnique({
      where: { id: Number(productId) }
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const order = await prisma.order.create({
      data: {
        buyerId: req.user.id,
        farmerId: product.farmerId,  // ✅ IMPORTANT
        productId: product.id,
        quantity: Number(quantity),
        status: "PENDING"
      },
    });

    res.status(201).json(order);

  } catch (error) {
    console.error("CREATE ORDER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});


/* ==========================
   BUYER: VIEW MY ORDERS
========================== */
router.get("/buyer", protect, authorize(["buyer"]), async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { buyerId: req.user.id },
      include: {
        product: true
      }
    });

    res.json(orders);

  } catch (error) {
    console.error("GET BUYER ORDERS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});


/* ==========================
   FARMER: VIEW RECEIVED ORDERS
========================== */
router.get("/farmer", protect, authorize(["farmer"]), async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { farmerId: req.user.id },
      include: {
        product: true,
        buyer: true
      }
    });

    res.json(orders);

  } catch (error) {
    console.error("GET FARMER ORDERS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});


/* ==========================
   UPDATE ORDER STATUS (Farmer)
========================== */
router.put("/:id", protect, authorize(["farmer"]), async (req, res) => {
  try {
    const { status } = req.body;

    const order = await prisma.order.update({
      where: { id: Number(req.params.id) },
      data: { status }
    });

    res.json(order);

  } catch (error) {
    console.error("UPDATE ORDER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;