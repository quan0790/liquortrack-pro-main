const express = require("express");
const inventoryController = require("../controllers/inventoryController");

module.exports = (io) => {
  const router = express.Router();

  router.get("/", inventoryController.getProducts);
  router.post("/", (req, res) => inventoryController.addProduct(req, res, io));
  router.put("/:id", (req, res) => inventoryController.updateProduct(req, res, io));
  router.delete("/:id", (req, res) => inventoryController.deleteProduct(req, res, io));

  return router;
};
