const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/userController');
const { authMiddleware, checkPermission } = require('../middleware/auth');

router.get('/', authMiddleware, checkPermission('view_users'), getAllUsers);
router.get('/:id', authMiddleware, checkPermission('view_users'), getUserById);
router.post('/', authMiddleware, checkPermission('edit_users'), createUser);
router.put('/:id', authMiddleware, checkPermission('edit_users'), updateUser);
router.delete('/:id', authMiddleware, checkPermission('edit_users'), deleteUser);

module.exports = router;

