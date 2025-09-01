const express = require("express");
const {
  fetchOrderByUser,
  createOrder,
  deleteOrder,
  updateOrder,
  fetchAllOrders,
} = require("../controller/Order");

const router = express.Router();
// /products is already added in base path
router
  .post("/", createOrder)
  .get("/own/", fetchOrderByUser)
  .delete("/:id", deleteOrder)
  .patch("/:id", updateOrder)                               
  .get("/", fetchAllOrders);

exports.router = router;
