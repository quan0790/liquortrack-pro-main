const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    barcode: { type: String, unique: true },
    category: { type: String, required: true },
    bottleSize: String,
    quantity: { type: Number, default: 0 },
    buyingPrice: Number,
    sellingPrice: Number,
    supplier: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
