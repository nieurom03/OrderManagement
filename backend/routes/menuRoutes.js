const express = require('express');
const router = express.Router();
const { getMenu } = require('../controllers/menuController');
const { authMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, getMenu);

module.exports = router;

