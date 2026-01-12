const fs = require('fs');
const path = require('path');

const shippersPath = path.join(__dirname, '../data/shippers.json');

const getAllShippers = (req, res) => {
  try {
    const shippers = JSON.parse(fs.readFileSync(shippersPath, 'utf8'));
    res.json(shippers);
  } catch (error) {
    console.error('Get all shippers error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getShipperById = (req, res) => {
  try {
    const { id } = req.params;
    const shippers = JSON.parse(fs.readFileSync(shippersPath, 'utf8'));
    const shipper = shippers.find(s => s.id === id);

    if (!shipper) {
      return res.status(404).json({ error: 'Shipper not found' });
    }

    res.json(shipper);
  } catch (error) {
    console.error('Get shipper by ID error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createShipper = (req, res) => {
  try {
    const { userId, fullName, phone, vehicle, licensePlate } = req.body;

    if (!fullName || !phone) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const shippers = JSON.parse(fs.readFileSync(shippersPath, 'utf8'));

    const newShipper = {
      id: `shipper-${Date.now()}`,
      userId: userId || null,
      fullName,
      phone,
      vehicle: vehicle || 'Motorcycle',
      licensePlate: licensePlate || '',
      status: 'active',
      currentLocation: {
        lat: 10.762622,
        lng: 106.660172
      },
      rating: 5.0,
      totalDeliveries: 0,
      createdAt: new Date().toISOString()
    };

    shippers.push(newShipper);
    fs.writeFileSync(shippersPath, JSON.stringify(shippers, null, 2));

    res.status(201).json(newShipper);
  } catch (error) {
    console.error('Create shipper error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateShipper = (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const shippers = JSON.parse(fs.readFileSync(shippersPath, 'utf8'));
    const shipperIndex = shippers.findIndex(s => s.id === id);

    if (shipperIndex === -1) {
      return res.status(404).json({ error: 'Shipper not found' });
    }

    shippers[shipperIndex] = { ...shippers[shipperIndex], ...updates };
    fs.writeFileSync(shippersPath, JSON.stringify(shippers, null, 2));

    res.json(shippers[shipperIndex]);
  } catch (error) {
    console.error('Update shipper error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateShipperLocation = (req, res) => {
  try {
    const { id } = req.params;
    const { lat, lng } = req.body;

    if (!lat || !lng) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    const shippers = JSON.parse(fs.readFileSync(shippersPath, 'utf8'));
    const shipperIndex = shippers.findIndex(s => s.id === id);

    if (shipperIndex === -1) {
      return res.status(404).json({ error: 'Shipper not found' });
    }

    shippers[shipperIndex].currentLocation = { lat, lng };
    fs.writeFileSync(shippersPath, JSON.stringify(shippers, null, 2));

    res.json(shippers[shipperIndex]);
  } catch (error) {
    console.error('Update shipper location error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteShipper = (req, res) => {
  try {
    const { id } = req.params;
    const shippers = JSON.parse(fs.readFileSync(shippersPath, 'utf8'));
    const filteredShippers = shippers.filter(s => s.id !== id);

    if (shippers.length === filteredShippers.length) {
      return res.status(404).json({ error: 'Shipper not found' });
    }

    fs.writeFileSync(shippersPath, JSON.stringify(filteredShippers, null, 2));
    res.json({ message: 'Shipper deleted successfully' });
  } catch (error) {
    console.error('Delete shipper error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllShippers,
  getShipperById,
  createShipper,
  updateShipper,
  updateShipperLocation,
  deleteShipper
};

