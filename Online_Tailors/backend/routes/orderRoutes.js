const express = require("express");
const router = express.Router();

const {
  createOrder,
  getTailorOrders,
  updateOrderStatus,
  getCustomerOrders   
} = require("../controllers/orderController");

router.post("/create", createOrder);
router.get("/tailor/:id", getTailorOrders);
router.put("/update/:id", updateOrderStatus);
router.get("/customer/:id", getCustomerOrders);

module.exports = router;