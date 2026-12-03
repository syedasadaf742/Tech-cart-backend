require("dotenv").config();

require("dns").setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/Product");
const { protect, adminOnly } = require("./middleware/authMiddleware");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);
const orderRoutes = require("./routes/orderRoutes");
app.use("/orders", orderRoutes);

const PORT = 5000;

// GET: Fetch all products
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// POST: Add a new product
app.post("/products", protect, adminOnly, async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();

    res.status(201).json({
      message: "Product added successfully!",
      product: savedProduct,
    });
  } catch (error) {
    res.status(400).json({
      message: "Could not add product",
      error: error.message,
    });
  }
});

// PUT: Update a product
app.put("/products/:id", protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { id: Number(req.params.id) },
      req.body,
      { new: true, runValidators: true },
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({
      message: "Product updated successfully!",
      product,
    });
  } catch (error) {
    res.status(400).json({
      message: "Could not update product",
      error: error.message,
    });
  }
});

// DELETE: Delete a product
app.delete("/products/:id", protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      id: Number(req.params.id),
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product" });
  }
});

// Connect to local MongoDB and start server
mongoose
  .connect("mongodb://127.0.0.1:27017/techcart")
  .then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`TechCart server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });
