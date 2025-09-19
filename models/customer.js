const mongoose = require("mongoose");

const salesSchema = new mongoose.Schema({
  item: { type: String, required: true, trim: true },
  quantity: { type: Number, required: true, min: 0 },
  price: { type: Number, required: true, min: 0 },
  amount: { type: Number, required: true, min: 0 },
});

const receivedDataSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  amount: { type: Number, required: true, min: 0 },
});

const customerSchema = new mongoose.Schema(
  {
    customer: { type: String, required: true, trim: true },
    sales: [salesSchema],
    receivedData: [receivedDataSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Customer", customerSchema);
