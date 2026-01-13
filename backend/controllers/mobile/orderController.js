const fs = require('fs');
const path = require('path');

const ordersPath = path.join(__dirname, '../../data/orders.json');

// Get orders for current shipper
const getShipperOrders = (req, res) => {
  try {
    const shipperId = req.user.userId;
    const { status } = req.query;

    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    
    let shipperOrders = orders.filter(o => o.shipperId === shipperId);

    if (status) {
      shipperOrders = shipperOrders.filter(o => o.status === status);
    }

    // Sort by date (newest first)
    shipperOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      data: shipperOrders,
      meta: {
        total: shipperOrders.length,
        pending: orders.filter(o => o.shipperId === shipperId && o.status === 'assigned').length,
        inProgress: orders.filter(o => o.shipperId === shipperId && o.status === 'in_progress').length,
        completed: orders.filter(o => o.shipperId === shipperId && o.status === 'completed').length
      }
    });
  } catch (error) {
    console.error('Get shipper orders error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};

// Get order detail
const getOrderDetail = (req, res) => {
  try {
    const { id } = req.params;
    const shipperId = req.user.userId;

    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    const order = orders.find(o => o.id === id && o.shipperId === shipperId);

    if (!order) {
      return res.status(404).json({ 
        success: false,
        error: 'Order not found' 
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Get order detail error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};

// Update order status
const updateOrderStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    const shipperId = req.user.userId;

    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    const index = orders.findIndex(o => o.id === id && o.shipperId === shipperId);

    if (index === -1) {
      return res.status(404).json({ 
        success: false,
        error: 'Order not found' 
      });
    }

    // Validate status transition
    const validStatuses = ['assigned', 'in_progress', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        success: false,
        error: 'Invalid status' 
      });
    }

    orders[index].status = status;
    orders[index].updatedAt = new Date().toISOString();
    
    if (notes) {
      orders[index].notes = notes;
    }

    if (status === 'completed') {
      orders[index].completedAt = new Date().toISOString();
    }

    fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));

    res.json({
      success: true,
      data: orders[index],
      message: `Order status updated to ${status}`
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};

// Accept order (change from assigned to in_progress)
const acceptOrder = (req, res) => {
  try {
    const { id } = req.params;
    const shipperId = req.user.userId;

    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    const index = orders.findIndex(o => o.id === id && o.shipperId === shipperId);

    if (index === -1) {
      return res.status(404).json({ 
        success: false,
        error: 'Order not found' 
      });
    }

    if (orders[index].status !== 'assigned') {
      return res.status(400).json({ 
        success: false,
        error: 'Order cannot be accepted' 
      });
    }

    orders[index].status = 'in_progress';
    orders[index].acceptedAt = new Date().toISOString();
    orders[index].updatedAt = new Date().toISOString();

    fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));

    res.json({
      success: true,
      data: orders[index],
      message: 'Order accepted successfully'
    });
  } catch (error) {
    console.error('Accept order error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};

// Complete order
const completeOrder = (req, res) => {
  try {
    const { id } = req.params;
    const { notes, signature } = req.body;
    const shipperId = req.user.userId;

    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    const index = orders.findIndex(o => o.id === id && o.shipperId === shipperId);

    if (index === -1) {
      return res.status(404).json({ 
        success: false,
        error: 'Order not found' 
      });
    }

    if (orders[index].status !== 'in_progress') {
      return res.status(400).json({ 
        success: false,
        error: 'Order must be in progress to complete' 
      });
    }

    orders[index].status = 'completed';
    orders[index].completedAt = new Date().toISOString();
    orders[index].updatedAt = new Date().toISOString();
    
    if (notes) {
      orders[index].notes = notes;
    }
    
    if (signature) {
      orders[index].signature = signature;
    }

    fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));

    res.json({
      success: true,
      data: orders[index],
      message: 'Order completed successfully'
    });
  } catch (error) {
    console.error('Complete order error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Internal server error' 
    });
  }
};

module.exports = {
  getShipperOrders,
  getOrderDetail,
  updateOrderStatus,
  acceptOrder,
  completeOrder
};

