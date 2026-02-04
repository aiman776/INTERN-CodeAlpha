const express = require('express');
const {
  getAllProducts,
  getProductById
} = require('../controllers/productController');

const router = express.Router();
// Seed route FIRST
router.get('/seed', async (req, res) => {
  try {
    const products = [
      {
        name: "Fresh Mushrooms",
        price: 4.99,
        description: "Fresh and organic mushrooms from the farm.",
        image: "https://example.com/mushrooms.jpg",
        category: "Vegetables"
      },
      {
        name: "Red Onions",
        price: 2.99,
        description: "Crisp red onions",
        image: "https://example.com/onion.jpg",
        category: "Vegetables"
      },
      {
        name: "Tomatoes",
        price: 3.5,
        description: "Juicy fresh tomatoes",
        image: "https://example.com/tomatoes.jpg",
        category: "Vegetables"
      }
    ];

    const Product = require('../models/Product');
    await Product.insertMany(products);

    res.send("Seed products added successfully!");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Existing routes AFTER seed
router.get('/', getAllProducts);
router.get('/:id', getProductById);

module.exports = router;
