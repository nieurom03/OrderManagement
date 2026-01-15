# Order Management System

A comprehensive delivery management web application with features for managing orders, shippers, routes, and users.

## Features

### Web Application (Admin/Management)
- ✅ **Authentication & Authorization**: Login system with role-based permissions
- ✅ **Dashboard**: Overview with statistics and recent orders
- ✅ **Order Management**: Create, update, and track orders
- ✅ **Shipper Management**: Manage delivery personnel with real-time location tracking
- ✅ **Route Management**: View delivery routes on interactive maps
- ✅ **User Management**: Admin panel for managing users and permissions
- ✅ **Product Management**: Manage products with stock and status
- ✅ **💬 Chat System**: Real-time messaging between team members with unread notifications
- ✅ **Dark Mode**: MS Teams-inspired theme with dark/light mode toggle
- ✅ **Multi-language**: Support for English and Vietnamese
- ✅ **📱 Fully Responsive**: Optimized for mobile, tablet, and desktop with touch-friendly UI

### Mobile Application (Shipper App)
- ✅ **📱 React Native App**: Native mobile app for delivery drivers
- ✅ **Shipper Authentication**: Secure login for shippers only
- ✅ **Order Management**: View, accept, and complete delivery orders
- ✅ **Map Integration**: Interactive maps with pickup/delivery routes
- ✅ **Real-time Updates**: Live order status and statistics
- ✅ **Offline Storage**: Token persistence with AsyncStorage
- ✅ **MS Teams Design**: Consistent design language across platforms

## Technology Stack

### Web Frontend
- **React 18** - UI library
- **Redux** - State management
- **Redux Saga** - Side effects management
- **React Router** - Navigation
- **i18next** - Internationalization
- **Leaflet** - Map integration
- **Axios** - HTTP client
- **Vite** - Build tool

### Mobile App (React Native)
- **React Native** - Native mobile framework
- **Expo** - Development platform
- **Redux Toolkit** - Modern Redux
- **Redux Saga** - Side effects management
- **React Navigation** - Native navigation
- **React Native Maps** - Map integration
- **AsyncStorage** - Local storage
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **JSON files** - Data storage
- **Dual API**: Separate endpoints for web (`/api/*`) and mobile (`/api/mobile/*`)

## Project Structure

```
OrderManagement/
├── backend/
│   ├── controllers/         # API controllers
│   │   ├── mobile/         # Mobile-specific controllers
│   │   │   ├── authController.js
│   │   │   └── orderController.js
│   │   └── ...            # Web controllers
│   ├── routes/             # API routes
│   │   ├── mobile/         # Mobile-specific routes
│   │   └── ...            # Web routes
│   ├── middleware/         # Auth middleware
│   ├── data/              # JSON database files
│   │   ├── users.json
│   │   ├── orders.json
│   │   ├── shippers.json
│   │   ├── routes.json
│   │   ├── messages.json
│   │   ├── products.json
│   │   ├── menu.json
│   │   └── permissions.json
│   ├── server.js          # Entry point
│   └── package.json
├── frontend/              # Web application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── redux/         # Redux setup
│   │   ├── services/      # API services
│   │   ├── styles/        # CSS files
│   │   ├── i18n/          # Translations
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
├── mobile/                # Mobile application (React Native)
│   ├── src/
│   │   ├── screens/       # Mobile screens
│   │   ├── navigation/    # Navigation setup
│   │   ├── redux/         # Redux Toolkit + Saga
│   │   ├── services/      # API services
│   │   ├── theme/         # Colors & styling
│   │   └── config/        # Configuration
│   ├── App.js
│   ├── app.json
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

### Web Application
| Role | Username | Password |
|------|----------|----------|
| Admin | admin | password123 |
| Shipper | shipper1 | password123 |
| Customer | customer1 | password123 |

### Mobile Application (Shipper only)
| Role | Username | Password |
|------|----------|----------|
| Shipper | shipper1 | password123 |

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

### 8. Products Management
- Add products with code, stock quantity, and status
- Filter by status (Active, Low Stock, Out of Stock, Discontinued)
- Search by product name or code
- Edit and manage product inventory

### 9. Settings
- Toggle between light and dark mode
- Change language (English/Vietnamese)
- View profile information

## 📱 Mobile App (Shipper App)

### Quick Start
See [Mobile App Quick Start Guide](MOBILE_QUICKSTART.md) for detailed setup instructions.

### Features
1. **Login**: Shipper authentication
2. **Dashboard**: Order statistics and quick actions
3. **Orders List**: Filter (All/Pending/Active/Completed)
4. **Order Details**: 
   - Complete order information
   - Interactive map with route
   - Accept pending orders
   - Complete in-progress orders
5. **Profile**: View shipper information and logout

### Technology
- React Native with Expo
- Redux Toolkit + Redux Saga
- React Navigation
- React Native Maps
- AsyncStorage for token persistence

### API Endpoints (Mobile-specific)
```
POST /api/mobile/auth/login              - Shipper login
GET  /api/mobile/auth/profile            - Get profile
PUT  /api/mobile/auth/profile            - Update profile
POST /api/mobile/auth/change-password    - Change password

GET  /api/mobile/orders                  - Get shipper's orders
GET  /api/mobile/orders/:id              - Get order detail
POST /api/mobile/orders/:id/accept       - Accept order
POST /api/mobile/orders/:id/complete     - Complete order
PUT  /api/mobile/orders/:id/status       - Update status
```

For detailed mobile documentation, see [MOBILE_APP.md](MOBILE_APP.md)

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

### Products
```
GET    /api/products          - Get all products
GET    /api/products/:id      - Get product by ID
POST   /api/products          - Create product
PUT    /api/products/:id      - Update product
DELETE /api/products/:id      - Delete product
```

### Mobile API (Shipper App)
```
POST /api/mobile/auth/login              - Mobile login (shipper only)
GET  /api/mobile/auth/profile            - Get shipper profile
PUT  /api/mobile/auth/profile            - Update profile
POST /api/mobile/auth/change-password    - Change password

GET  /api/mobile/orders                  - Get shipper's orders
GET  /api/mobile/orders/:id              - Get order detail
POST /api/mobile/orders/:id/accept       - Accept order
POST /api/mobile/orders/:id/complete     - Complete order
PUT  /api/mobile/orders/:id/status       - Update order status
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

### General
- 📖 [Main README](README.md) - This file
- 🚀 [Quick Start](START.md) - Quick start guide
- 🔧 [Setup Script](setup.sh) - Automated setup

### Web Application
- 💬 [Chat Feature Guide](CHAT_FEATURE.md) - Detailed chat functionality documentation
- 📦 [Products Module](PRODUCTS_MODULE.md) - Product management documentation
- 🎨 [MS Teams Style Guide](MS_TEAMS_STYLE.md) - UI/UX styling reference
- 📱 [Responsive Design](RESPONSIVE_DESIGN.md) - Mobile, tablet, desktop optimization
- 📊 [Pagination & Tables](PAGINATION.md) - Table pagination và horizontal scroll

### Mobile Application
- 📱 [Mobile App Overview](MOBILE_APP.md) - Complete mobile implementation guide
- 🚀 [Mobile Quick Start](MOBILE_QUICKSTART.md) - Mobile setup guide
- 📂 [Mobile README](mobile/README.md) - Mobile app documentation

## Support

For issues and questions, please create an issue in the repository.

