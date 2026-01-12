const express = require('express');
const router = express.Router();
const {
  getAllShippers,
  getShipperById,
  createShipper,
  updateShipper,
  updateShipperLocation,
  deleteShipper
} = require('../controllers/shipperController');
const { authMiddleware, checkPermission } = require('../middleware/auth');

router.get('/', authMiddleware, checkPermission('view_shippers'), getAllShippers);
router.get('/:id', authMiddleware, checkPermission('view_shippers'), getShipperById);
router.post('/', authMiddleware, checkPermission('edit_shippers'), createShipper);
router.put('/:id', authMiddleware, checkPermission('edit_shippers'), updateShipper);
router.put('/:id/location', authMiddleware, updateShipperLocation);
router.delete('/:id', authMiddleware, checkPermission('edit_shippers'), deleteShipper);

module.exports = router;

