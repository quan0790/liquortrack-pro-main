const Product = require("../models/Product");

// Get all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    const categories = [...new Set(products.map(p => p.category))];
    res.json({ products, categories });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add new product
exports.addProduct = async (req, res, io) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();

    const products = await Product.find();
    const categories = [...new Set(products.map(p => p.category))];
    io.emit("inventoryUpdate", { products, categories });

    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update product
exports.updateProduct = async (req, res, io) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });

    const products = await Product.find();
    const categories = [...new Set(products.map(p => p.category))];
    io.emit("inventoryUpdate", { products, categories });

    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res, io) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    const products = await Product.find();
    const categories = [...new Set(products.map(p => p.category))];
    io.emit("inventoryUpdate", { products, categories });

    res.status(204).send();
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
