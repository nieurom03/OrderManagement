const fs = require('fs');
const path = require('path');

const ordersPath = path.join(__dirname, '../data/orders.json');

const getAllOrders = (req, res) => {
  try {
    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    const { status, shipperId, customerId } = req.query;

    let filteredOrders = orders;

    if (status) {
      filteredOrders = filteredOrders.filter(o => o.status === status);
    }
    if (shipperId) {
      filteredOrders = filteredOrders.filter(o => o.shipperId === shipperId);
    }
    if (customerId) {
      filteredOrders = filteredOrders.filter(o => o.customerId === customerId);
    }

    res.json(filteredOrders);
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getOrderById = (req, res) => {
  try {
    const { id } = req.params;
    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    const order = orders.find(o => o.id === id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Get order by ID error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createOrder = (req, res) => {
  try {
    const {
      customerId,
      customerName,
      customerPhone,
      pickupLocation,
      deliveryLocation,
      items,
      totalAmount
    } = req.body;

    if (!customerId || !pickupLocation || !deliveryLocation || !items) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    const orderNumber = `ORD-${new Date().getFullYear()}-${String(orders.length + 1).padStart(3, '0')}`;

    const newOrder = {
      id: `order-${Date.now()}`,
      orderNumber,
      customerId,
      customerName,
      customerPhone,
      pickupLocation,
      deliveryLocation,
      items,
      totalAmount,
      shipperId: null,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    orders.push(newOrder);
    fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));

    res.status(201).json(newOrder);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateOrder = (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    const orderIndex = orders.findIndex(o => o.id === id);

    if (orderIndex === -1) {
      return res.status(404).json({ error: 'Order not found' });
    }

    orders[orderIndex] = {
      ...orders[orderIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    if (updates.status === 'completed') {
      orders[orderIndex].completedAt = new Date().toISOString();
    }

    fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));

    res.json(orders[orderIndex]);
  } catch (error) {
    console.error('Update order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const assignShipper = (req, res) => {
  try {
    const { id } = req.params;
    const { shipperId } = req.body;

    if (!shipperId) {
      return res.status(400).json({ error: 'Shipper ID is required' });
    }

    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    const orderIndex = orders.findIndex(o => o.id === id);

    if (orderIndex === -1) {
      return res.status(404).json({ error: 'Order not found' });
    }

    orders[orderIndex].shipperId = shipperId;
    orders[orderIndex].status = 'assigned';
    orders[orderIndex].updatedAt = new Date().toISOString();

    fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));

    res.json(orders[orderIndex]);
  } catch (error) {
    console.error('Assign shipper error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteOrder = (req, res) => {
  try {
    const { id } = req.params;
    const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
    const filteredOrders = orders.filter(o => o.id !== id);

    if (orders.length === filteredOrders.length) {
      return res.status(404).json({ error: 'Order not found' });
    }

    fs.writeFileSync(ordersPath, JSON.stringify(filteredOrders, null, 2));
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    console.error('Delete order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  assignShipper,
  deleteOrder
};

