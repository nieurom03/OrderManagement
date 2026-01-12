# Order Management System

A comprehensive delivery management web application with features for managing orders, shippers, routes, and users.

## Features

- ✅ **Authentication & Authorization**: Login system with role-based permissions
- ✅ **Dashboard**: Overview with statistics and recent orders
- ✅ **Order Management**: Create, update, and track orders
- ✅ **Shipper Management**: Manage delivery personnel with real-time location tracking
- ✅ **Route Management**: View delivery routes on interactive maps
- ✅ **User Management**: Admin panel for managing users and permissions
- ✅ **💬 Chat System**: Real-time messaging between team members with unread notifications
- ✅ **Dark Mode**: MS Teams-inspired theme with dark/light mode toggle
- ✅ **Multi-language**: Support for English and Vietnamese
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technology Stack

### Frontend
- **React 18** - UI library
- **Redux** - State management
- **Redux Saga** - Side effects management
- **React Router** - Navigation
- **i18next** - Internationalization
- **Leaflet** - Map integration
- **Axios** - HTTP client
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **JSON files** - Data storage

## Project Structure

```
OrderManagement/
├── backend/
│   ├── controllers/       # API controllers
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   ├── data/            # JSON database files
│   │   ├── users.json
│   │   ├── orders.json
│   │   ├── shippers.json
│   │   ├── routes.json
│   │   ├── messages.json
│   │   ├── menu.json
│   │   └── permissions.json
│   ├── server.js        # Entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── redux/       # Redux setup
│   │   │   ├── actions/
│   │   │   ├── reducers/
│   │   │   ├── sagas/
│   │   │   ├── selectors/
│   │   │   └── store.js
│   │   ├── services/    # API services
│   │   ├── styles/      # CSS files
│   │   ├── i18n/        # Translations
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Edit the `.env` file if needed:
```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Default Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | password123 |
| Shipper | shipper1 | password123 |
| Customer | customer1 | password123 |

## Features Guide

### 1. Login
- Access the application at `http://localhost:3000/login`
- Use the default credentials above
- After login, you'll be redirected to the dashboard

### 2. Dashboard
- View total orders, active shippers, completed orders, and revenue
- Quick overview of recent orders
- Statistics cards with color-coded indicators

### 3. Orders Management
- Create new orders with pickup and delivery locations
- Assign shippers to orders
- Track order status (pending, assigned, in progress, completed, cancelled)
- Filter orders by status
- Edit or delete orders

### 4. Shippers Management
- Add new shippers with vehicle information
- View shipper details including rating and total deliveries
- Update shipper status (active, inactive, busy)
- Track current location (latitude, longitude)

### 5. Routes
- View all delivery routes
- Interactive map showing start point, end point, and waypoints
- Real-time route tracking
- Distance and duration information

### 6. Users Management (Admin only)
- Create new users with roles and permissions
- Assign specific permissions to users
- Manage user status (active/inactive)
- Edit user information

### 7. Chat System 💬
- Real-time messaging between team members
- Contact list with last message preview
- Unread message badges (per conversation and total count)
- MS Teams-inspired chat interface
- Auto-refresh every 3 seconds
- Message read/unread status tracking

### 8. Settings
- Toggle between light and dark mode
- Change language (English/Vietnamese)
- View profile information

## API Endpoints

### Authentication
```
POST /api/auth/login       - Login
POST /api/auth/register    - Register
GET  /api/auth/profile     - Get profile
```

### Users
```
GET    /api/users          - Get all users
GET    /api/users/:id      - Get user by ID
POST   /api/users          - Create user
PUT    /api/users/:id      - Update user
DELETE /api/users/:id      - Delete user
```

### Shippers
```
GET    /api/shippers           - Get all shippers
GET    /api/shippers/:id       - Get shipper by ID
POST   /api/shippers           - Create shipper
PUT    /api/shippers/:id       - Update shipper
PUT    /api/shippers/:id/location - Update location
DELETE /api/shippers/:id       - Delete shipper
```

### Orders
```
GET    /api/orders            - Get all orders
GET    /api/orders/:id        - Get order by ID
POST   /api/orders            - Create order
PUT    /api/orders/:id        - Update order
PUT    /api/orders/:id/assign - Assign shipper
DELETE /api/orders/:id        - Delete order
```

### Routes
```
GET    /api/routes                - Get all routes
GET    /api/routes/:id            - Get route by ID
POST   /api/routes                - Create route
POST   /api/routes/:id/waypoint   - Add waypoint
PUT    /api/routes/:id/complete   - Complete route
DELETE /api/routes/:id            - Delete route
```

### Menu
```
GET /api/menu - Get menu items based on permissions
```

### Chat
```
GET    /api/chat/contacts              - Get chat contacts
GET    /api/chat/conversation/:userId  - Get conversation with user
POST   /api/chat/send                  - Send message
POST   /api/chat/mark-read             - Mark messages as read
GET    /api/chat/unread-count          - Get unread count
```

## Permissions System

The application uses a role-based permission system:

### Roles
- **Admin**: Full access to all features
- **Shipper**: Can view and manage assigned orders and routes
- **Customer**: Can view and create orders

### Permissions
- `view_dashboard` - Access dashboard
- `view_users` - View users list
- `edit_users` - Create, update, delete users
- `view_orders` - View orders list
- `edit_orders` - Create, update, delete orders
- `view_shippers` - View shippers list
- `edit_shippers` - Create, update, delete shippers
- `view_routes` - View routes
- `edit_routes` - Create, update, delete routes

## Customization

### Theme Colors
Edit `/frontend/src/styles/theme.css` to customize colors:
- `--accent-primary`: Main brand color
- `--bg-primary`: Background color
- `--text-primary`: Text color

### Languages
Add new languages by:
1. Creating a new JSON file in `/frontend/src/i18n/locales/`
2. Importing it in `/frontend/src/i18n/index.js`
3. Adding the option in Settings component

### Menu Items
Edit `/backend/data/menu.json` to add/remove menu items:
```json
{
  "id": "menu-x",
  "key": "menuKey",
  "icon": "material_icon_name",
  "path": "/route-path",
  "permissions": ["required_permission"],
  "order": 1
}
```

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Uses Vite HMR
```

### Build for Production

Frontend:
```bash
cd frontend
npm run build
```

The built files will be in `/frontend/dist`

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use:
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change `port` in `frontend/vite.config.js`

### CORS Issues
Make sure the backend CORS configuration allows your frontend origin.

### Map Not Displaying
Ensure you have an internet connection for OpenStreetMap tiles.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is for educational purposes.

## Documentation

- 📖 [Main README](README.md) - This file
- 💬 [Chat Feature Guide](CHAT_FEATURE.md) - Detailed chat functionality documentation
- 🎨 [MS Teams Style Guide](MS_TEAMS_STYLE.md) - UI/UX styling reference
- 🚀 [Quick Start](START.md) - Quick start guide
- 🔧 [Setup Script](setup.sh) - Automated setup

## Support

For issues and questions, please create an issue in the repository.

