const express = require('express');
const router = express.Router();
const {
  mobileLogin,
  getMobileProfile,
  updateMobileProfile,
  changePassword
} = require('../../controllers/mobile/authController');
const { authMiddleware } = require('../../middleware/auth');

router.post('/login', mobileLogin);
router.get('/profile', authMiddleware, getMobileProfile);
router.put('/profile', authMiddleware, updateMobileProfile);
router.post('/change-password', authMiddleware, changePassword);

module.exports = router;

