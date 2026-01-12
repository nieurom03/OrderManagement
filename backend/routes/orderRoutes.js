const express = require('express');
const router = express.Router();
const {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  assignShipper,
  deleteOrder
} = require('../controllers/orderController');
const { authMiddleware, checkPermission } = require('../middleware/auth');

router.get('/', authMiddleware, checkPermission('view_orders'), getAllOrders);
router.get('/:id', authMiddleware, checkPermission('view_orders'), getOrderById);
router.post('/', authMiddleware, createOrder);
router.put('/:id', authMiddleware, checkPermission('edit_orders'), updateOrder);
router.put('/:id/assign', authMiddleware, checkPermission('edit_orders'), assignShipper);
router.delete('/:id', authMiddleware, checkPermission('edit_orders'), deleteOrder);

module.exports = router;

