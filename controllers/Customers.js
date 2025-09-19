const Customer = require("../models/customer");

/**
 * Add new customer
 */
const addCustomer = async (req, res) => {
  try {
    const { customer } = req.body;
    if (!customer) return res.status(400).json({ message: "Customer name is required" });

    const newCustomer = new Customer({ customer });
    await newCustomer.save();

    res.status(201).json(newCustomer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Get all customers (paginated)
 */
const getCustomers = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const customers = await Customer.find()
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Customer.countDocuments();

    res.json({
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      customers,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Get single customer by ID
 */
const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    res.json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Update customer details
 */
const updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    res.json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Delete customer
 */
const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    res.json({ message: "Customer deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Add sales record to customer
 */
const addSale = async (req, res) => {
  try {
    const { item, quantity, price, amount } = req.body;
    const customer = await Customer.findById(req.params.id);

    if (!customer) return res.status(404).json({ message: "Customer not found" });

    customer.sales.push({ item, quantity, price, amount });
    await customer.save();

    res.status(201).json(customer.sales);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Add received data to customer
 */
const addReceived = async (req, res) => {
  try {
    const { date, amount } = req.body;
    const customer = await Customer.findById(req.params.id);

    if (!customer) return res.status(404).json({ message: "Customer not found" });

    customer.receivedData.push({ date, amount });
    await customer.save();

    res.status(201).json(customer.receivedData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Get paginated sales of customer
 */
const getSales = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const customer = await Customer.findById(req.params.id);

    if (!customer) return res.status(404).json({ message: "Customer not found" });

    const sales = customer.sales.slice((page - 1) * limit, page * limit);

    res.json({
      total: customer.sales.length,
      page: Number(page),
      pages: Math.ceil(customer.sales.length / limit),
      sales,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Get paginated received data of customer
 */
const getReceived = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const customer = await Customer.findById(req.params.id);

    if (!customer) return res.status(404).json({ message: "Customer not found" });

    const received = customer.receivedData.slice((page - 1) * limit, page * limit);

    res.json({
      total: customer.receivedData.length,
      page: Number(page),
      pages: Math.ceil(customer.receivedData.length / limit),
      received,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
  addSale,
  addReceived,
  getSales,
  getReceived,
};
