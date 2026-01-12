const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const messagesPath = path.join(__dirname, '../data/messages.json');
const usersPath = path.join(__dirname, '../data/users.json');

// Get all messages for current user (sent or received)
const getMessages = (req, res) => {
  try {
    const userId = req.user.userId;
    const messages = JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
    
    // Get messages where user is sender or receiver
    const userMessages = messages.filter(
      m => m.senderId === userId || m.receiverId === userId
    );

    // Sort by timestamp (newest first)
    userMessages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    res.json(userMessages);
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get conversation between two users
const getConversation = (req, res) => {
  try {
    const userId = req.user.userId;
    const { otherUserId } = req.params;

    const messages = JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
    
    // Get messages between these two users
    const conversation = messages.filter(
      m => (m.senderId === userId && m.receiverId === otherUserId) ||
           (m.senderId === otherUserId && m.receiverId === userId)
    );

    // Sort by timestamp (oldest first for conversation view)
    conversation.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    res.json(conversation);
  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Send a message
const sendMessage = (req, res) => {
  try {
    const senderId = req.user.userId;
    const { receiverId, message } = req.body;

    if (!receiverId || !message) {
      return res.status(400).json({ error: 'Receiver ID and message are required' });
    }

    const messages = JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));

    const sender = users.find(u => u.id === senderId);
    const receiver = users.find(u => u.id === receiverId);

    if (!sender || !receiver) {
      return res.status(404).json({ error: 'User not found' });
    }

    const newMessage = {
      id: `msg-${uuidv4()}`,
      senderId,
      senderName: sender.fullName,
      receiverId,
      receiverName: receiver.fullName,
      message,
      timestamp: new Date().toISOString(),
      read: false
    };

    messages.push(newMessage);
    fs.writeFileSync(messagesPath, JSON.stringify(messages, null, 2));

    res.status(201).json(newMessage);
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Mark messages as read
const markAsRead = (req, res) => {
  try {
    const userId = req.user.userId;
    const { otherUserId } = req.body;

    const messages = JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
    
    // Mark all messages from otherUser to currentUser as read
    messages.forEach(m => {
      if (m.senderId === otherUserId && m.receiverId === userId && !m.read) {
        m.read = true;
      }
    });

    fs.writeFileSync(messagesPath, JSON.stringify(messages, null, 2));

    res.json({ message: 'Messages marked as read' });
  } catch (error) {
    console.error('Mark as read error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get unread count
const getUnreadCount = (req, res) => {
  try {
    const userId = req.user.userId;
    const messages = JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
    
    const unreadCount = messages.filter(
      m => m.receiverId === userId && !m.read
    ).length;

    res.json({ unreadCount });
  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get all users except current user (for starting new chat)
const getAvailableUsers = (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    
    // Filter out current user and return only necessary fields
    const availableUsers = users
      .filter(u => u.id !== currentUserId)
      .map(u => ({
        id: u.id,
        fullName: u.fullName,
        username: u.username,
        role: u.role
      }));

    res.json(availableUsers);
  } catch (error) {
    console.error('Get available users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get chat contacts (users who have chatted with current user)
const getChatContacts = (req, res) => {
  try {
    const userId = req.user.userId;
    const messages = JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));

    // Get unique users who have chatted with current user
    const contactIds = new Set();
    messages.forEach(m => {
      if (m.senderId === userId) {
        contactIds.add(m.receiverId);
      } else if (m.receiverId === userId) {
        contactIds.add(m.senderId);
      }
    });

    // Get user details and last message
    const contacts = Array.from(contactIds).map(contactId => {
      const user = users.find(u => u.id === contactId);
      if (!user) return null;

      // Get last message with this contact
      const contactMessages = messages.filter(
        m => (m.senderId === userId && m.receiverId === contactId) ||
             (m.senderId === contactId && m.receiverId === userId)
      );
      contactMessages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      const lastMessage = contactMessages[0];

      // Count unread from this contact
      const unreadCount = messages.filter(
        m => m.senderId === contactId && m.receiverId === userId && !m.read
      ).length;

      return {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        role: user.role,
        lastMessage: lastMessage?.message || '',
        lastMessageTime: lastMessage?.timestamp || '',
        unreadCount
      };
    }).filter(Boolean);

    // Sort by last message time
    contacts.sort((a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime));

    res.json(contacts);
  } catch (error) {
    console.error('Get chat contacts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getMessages,
  getConversation,
  sendMessage,
  markAsRead,
  getUnreadCount,
  getChatContacts,
  getAvailableUsers
};

