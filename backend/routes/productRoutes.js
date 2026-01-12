const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  updateStock,
  getLowStock
} = require('../controllers/productController');
const { authMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, getProducts);
router.get('/low-stock', authMiddleware, getLowStock);
router.get('/:id', authMiddleware, getProductById);
router.post('/', authMiddleware, createProduct);
router.put('/:id', authMiddleware, updateProduct);
router.put('/:id/stock', authMiddleware, updateStock);
router.delete('/:id', authMiddleware, deleteProduct);

module.exports = router;

