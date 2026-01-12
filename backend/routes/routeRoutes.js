const express = require('express');
const router = express.Router();
const {
  getAllRoutes,
  getRouteById,
  createRoute,
  addWaypoint,
  completeRoute,
  deleteRoute
} = require('../controllers/routeController');
const { authMiddleware, checkPermission } = require('../middleware/auth');

router.get('/', authMiddleware, checkPermission('view_routes'), getAllRoutes);
router.get('/:id', authMiddleware, checkPermission('view_routes'), getRouteById);
router.post('/', authMiddleware, checkPermission('edit_routes'), createRoute);
router.post('/:id/waypoint', authMiddleware, addWaypoint);
router.put('/:id/complete', authMiddleware, completeRoute);
router.delete('/:id', authMiddleware, checkPermission('edit_routes'), deleteRoute);

module.exports = router;

