const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const usersPath = path.join(__dirname, '../data/users.json');

const getAllUsers = (req, res) => {
  try {
    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    const sanitizedUsers = users.map(({ password, ...user }) => user);
    res.json(sanitizedUsers);
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getUserById = (req, res) => {
  try {
    const { id } = req.params;
    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    const user = users.find(u => u.id === id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { password, ...sanitizedUser } = user;
    res.json(sanitizedUser);
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createUser = async (req, res) => {
  try {
    const { username, password, email, fullName, role, permissions } = req.body;

    if (!username || !password || !email) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    
    if (users.find(u => u.username === username)) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: `user-${Date.now()}`,
      username,
      password: hashedPassword,
      email,
      fullName: fullName || username,
      role: role || 'customer',
      permissions: permissions || ['view_orders'],
      createdAt: new Date().toISOString(),
      status: 'active'
    };

    users.push(newUser);
    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

    const { password: _, ...sanitizedUser } = newUser;
    res.status(201).json(sanitizedUser);
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, fullName, role, permissions, status, password } = req.body;

    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
      return res.status(404).json({ error: 'User not found' });
    }

    const updatedUser = { ...users[userIndex] };
    
    if (username) updatedUser.username = username;
    if (email) updatedUser.email = email;
    if (fullName) updatedUser.fullName = fullName;
    if (role) updatedUser.role = role;
    if (permissions) updatedUser.permissions = permissions;
    if (status) updatedUser.status = status;
    if (password) {
      updatedUser.password = await bcrypt.hash(password, 10);
    }

    users[userIndex] = updatedUser;
    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

    const { password: _, ...sanitizedUser } = updatedUser;
    res.json(sanitizedUser);
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteUser = (req, res) => {
  try {
    const { id } = req.params;
    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    const filteredUsers = users.filter(u => u.id !== id);

    if (users.length === filteredUsers.length) {
      return res.status(404).json({ error: 'User not found' });
    }

    fs.writeFileSync(usersPath, JSON.stringify(filteredUsers, null, 2));
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};

