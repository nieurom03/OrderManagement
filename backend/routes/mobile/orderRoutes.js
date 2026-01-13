const express = require('express');
const router = express.Router();
const {
  getShipperOrders,
  getOrderDetail,
  updateOrderStatus,
  acceptOrder,
  completeOrder
} = require('../../controllers/mobile/orderController');
const { authMiddleware } = require('../../middleware/auth');

router.get('/', authMiddleware, getShipperOrders);
router.get('/:id', authMiddleware, getOrderDetail);
router.put('/:id/status', authMiddleware, updateOrderStatus);
router.post('/:id/accept', authMiddleware, acceptOrder);
router.post('/:id/complete', authMiddleware, completeOrder);

module.exports = router;

