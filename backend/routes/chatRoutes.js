const express = require('express');
const router = express.Router();
const {
  getMessages,
  getConversation,
  sendMessage,
  markAsRead,
  getUnreadCount,
  getChatContacts,
  getAvailableUsers
} = require('../controllers/chatController');
const { authMiddleware } = require('../middleware/auth');

router.get('/messages', authMiddleware, getMessages);
router.get('/conversation/:otherUserId', authMiddleware, getConversation);
router.post('/send', authMiddleware, sendMessage);
router.post('/mark-read', authMiddleware, markAsRead);
router.get('/unread-count', authMiddleware, getUnreadCount);
router.get('/contacts', authMiddleware, getChatContacts);
router.get('/available-users', authMiddleware, getAvailableUsers);

module.exports = router;

