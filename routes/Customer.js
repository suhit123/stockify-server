const express = require("express");
const {
  addCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
  addSale,
  addReceived,
  getSales,
  getReceived,
} = require("../controllers/Customers");

const router = express.Router();

// Customers
router.post("/", addCustomer);
router.get("/", getCustomers);
router.get("/:id", getCustomerById);
router.put("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);

// Sales
router.post("/:id/sales", addSale);
router.get("/:id/sales", getSales);

// Received
router.post("/:id/received", addReceived);
router.get("/:id/received", getReceived);

exports.router=router;
