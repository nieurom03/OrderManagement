const fs = require('fs');
const path = require('path');

const menuPath = path.join(__dirname, '../data/menu.json');
const usersPath = path.join(__dirname, '../data/users.json');

const getMenu = (req, res) => {
  try {
    const menu = JSON.parse(fs.readFileSync(menuPath, 'utf8'));
    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    const user = users.find(u => u.id === req.user.userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Filter menu items based on user permissions
    const filteredMenu = menu.filter(item => {
      if (item.permissions.length === 0) return true;
      if (user.role === 'admin') return true;
      return item.permissions.some(perm => user.permissions.includes(perm));
    });

    res.json(filteredMenu);
  } catch (error) {
    console.error('Get menu error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getMenu };

