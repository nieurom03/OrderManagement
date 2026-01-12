const fs = require('fs');
const path = require('path');

const routesPath = path.join(__dirname, '../data/routes.json');

const getAllRoutes = (req, res) => {
  try {
    const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
    const { shipperId, orderId, status } = req.query;

    let filteredRoutes = routes;

    if (shipperId) {
      filteredRoutes = filteredRoutes.filter(r => r.shipperId === shipperId);
    }
    if (orderId) {
      filteredRoutes = filteredRoutes.filter(r => r.orderId === orderId);
    }
    if (status) {
      filteredRoutes = filteredRoutes.filter(r => r.status === status);
    }

    res.json(filteredRoutes);
  } catch (error) {
    console.error('Get all routes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getRouteById = (req, res) => {
  try {
    const { id } = req.params;
    const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
    const route = routes.find(r => r.id === id);

    if (!route) {
      return res.status(404).json({ error: 'Route not found' });
    }

    res.json(route);
  } catch (error) {
    console.error('Get route by ID error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createRoute = (req, res) => {
  try {
    const { orderId, shipperId, startPoint, endPoint } = req.body;

    if (!orderId || !shipperId || !startPoint || !endPoint) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));

    const newRoute = {
      id: `route-${Date.now()}`,
      orderId,
      shipperId,
      startPoint,
      endPoint,
      waypoints: [],
      distance: 0,
      duration: 0,
      status: 'in_progress',
      startedAt: new Date().toISOString()
    };

    routes.push(newRoute);
    fs.writeFileSync(routesPath, JSON.stringify(routes, null, 2));

    res.status(201).json(newRoute);
  } catch (error) {
    console.error('Create route error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const addWaypoint = (req, res) => {
  try {
    const { id } = req.params;
    const { lat, lng } = req.body;

    if (!lat || !lng) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
    const routeIndex = routes.findIndex(r => r.id === id);

    if (routeIndex === -1) {
      return res.status(404).json({ error: 'Route not found' });
    }

    const waypoint = {
      lat,
      lng,
      timestamp: new Date().toISOString()
    };

    routes[routeIndex].waypoints.push(waypoint);
    fs.writeFileSync(routesPath, JSON.stringify(routes, null, 2));

    res.json(routes[routeIndex]);
  } catch (error) {
    console.error('Add waypoint error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const completeRoute = (req, res) => {
  try {
    const { id } = req.params;
    const { distance, duration } = req.body;

    const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
    const routeIndex = routes.findIndex(r => r.id === id);

    if (routeIndex === -1) {
      return res.status(404).json({ error: 'Route not found' });
    }

    routes[routeIndex].status = 'completed';
    routes[routeIndex].completedAt = new Date().toISOString();
    if (distance) routes[routeIndex].distance = distance;
    if (duration) routes[routeIndex].duration = duration;

    fs.writeFileSync(routesPath, JSON.stringify(routes, null, 2));

    res.json(routes[routeIndex]);
  } catch (error) {
    console.error('Complete route error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteRoute = (req, res) => {
  try {
    const { id } = req.params;
    const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
    const filteredRoutes = routes.filter(r => r.id !== id);

    if (routes.length === filteredRoutes.length) {
      return res.status(404).json({ error: 'Route not found' });
    }

    fs.writeFileSync(routesPath, JSON.stringify(filteredRoutes, null, 2));
    res.json({ message: 'Route deleted successfully' });
  } catch (error) {
    console.error('Delete route error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllRoutes,
  getRouteById,
  createRoute,
  addWaypoint,
  completeRoute,
  deleteRoute
};

