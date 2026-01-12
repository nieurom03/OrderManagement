# Order Management Backend

Backend API for the Order Management System.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update the `.env` file with your configuration.

4. Start the server:
```bash
npm run dev
```

## Default Credentials

- **Admin**: username: `admin`, password: `password123`
- **Shipper**: username: `shipper1`, password: `password123`
- **Customer**: username: `customer1`, password: `password123`

## API Endpoints

### Authentication
- POST `/api/auth/login` - Login
- POST `/api/auth/register` - Register new user
- GET `/api/auth/profile` - Get user profile

### Users
- GET `/api/users` - Get all users
- GET `/api/users/:id` - Get user by ID
- POST `/api/users` - Create new user
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user

### Shippers
- GET `/api/shippers` - Get all shippers
- GET `/api/shippers/:id` - Get shipper by ID
- POST `/api/shippers` - Create new shipper
- PUT `/api/shippers/:id` - Update shipper
- PUT `/api/shippers/:id/location` - Update shipper location
- DELETE `/api/shippers/:id` - Delete shipper

### Orders
- GET `/api/orders` - Get all orders
- GET `/api/orders/:id` - Get order by ID
- POST `/api/orders` - Create new order
- PUT `/api/orders/:id` - Update order
- PUT `/api/orders/:id/assign` - Assign shipper to order
- DELETE `/api/orders/:id` - Delete order

### Routes
- GET `/api/routes` - Get all routes
- GET `/api/routes/:id` - Get route by ID
- POST `/api/routes` - Create new route
- POST `/api/routes/:id/waypoint` - Add waypoint to route
- PUT `/api/routes/:id/complete` - Complete route
- DELETE `/api/routes/:id` - Delete route

### Menu
- GET `/api/menu` - Get menu items based on user permissions

