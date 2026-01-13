const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const usersPath = path.join(__dirname, '../../data/users.json');

// Mobile Login (Shipper only)
const mobileLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ 
        success: false,
        error: 'Username and password are required' 
      });
    }

    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    const user = users.find(u => u.username === username);

    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: 'Invalid credentials' 
      });
    }

    // Only allow shipper role for mobile app
    if (user.role !== 'shipper') {
      return res.status(403).json({ 
        success: false,
        error: 'Mobile app is for shippers only' 
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false,
        error: 'Invalid credentials' 
      });
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' } // Longer expiry for mobile
    );

    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          username: user.username,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          phone: user.phone || '',
          avatar: user.avatar || null
        }
      }
    });
  } catch (error) {
    console.error('Mobile login error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};

// Get Mobile Profile
const getMobileProfile = (req, res) => {
  try {
    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    const user = users.find(u => u.id === req.user.userId);

    if (!user) {
      return res.status(404).json({ 
        success: false,
        error: 'User not found' 
      });
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        phone: user.phone || '',
        avatar: user.avatar || null,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Get mobile profile error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};

// Update Mobile Profile
const updateMobileProfile = (req, res) => {
  try {
    const { fullName, email, phone, avatar } = req.body;
    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    const index = users.findIndex(u => u.id === req.user.userId);

    if (index === -1) {
      return res.status(404).json({ 
        success: false,
        error: 'User not found' 
      });
    }

    users[index] = {
      ...users[index],
      fullName: fullName || users[index].fullName,
      email: email || users[index].email,
      phone: phone !== undefined ? phone : users[index].phone,
      avatar: avatar !== undefined ? avatar : users[index].avatar,
      updatedAt: new Date().toISOString()
    };

    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

    res.json({
      success: true,
      data: {
        id: users[index].id,
        username: users[index].username,
        fullName: users[index].fullName,
        email: users[index].email,
        role: users[index].role,
        phone: users[index].phone,
        avatar: users[index].avatar
      }
    });
  } catch (error) {
    console.error('Update mobile profile error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};

// Change Password
const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ 
        success: false,
        error: 'Old password and new password are required' 
      });
    }

    const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    const index = users.findIndex(u => u.id === req.user.userId);

    if (index === -1) {
      return res.status(404).json({ 
        success: false,
        error: 'User not found' 
      });
    }

    const isPasswordValid = await bcrypt.compare(oldPassword, users[index].password);

    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false,
        error: 'Old password is incorrect' 
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    users[index].password = hashedPassword;
    users[index].updatedAt = new Date().toISOString();

    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};

module.exports = {
  mobileLogin,
  getMobileProfile,
  updateMobileProfile,
  changePassword
};

