const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const usersPath = path.join(__dirname, '../data/users.json');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

const checkPermission = (permission) => {
  return (req, res, next) => {
    try {
      const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
      const user = users.find(u => u.id === req.user.userId);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (user.permissions.includes(permission) || user.role === 'admin') {
        next();
      } else {
        return res.status(403).json({ error: 'Permission denied' });
      }
    } catch (error) {
      return res.status(500).json({ error: 'Error checking permissions' });
    }
  };
};

module.exports = { authMiddleware, checkPermission };

