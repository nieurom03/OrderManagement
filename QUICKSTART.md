# 🚀 Quick Start Guide

## Overview
A complete Order Management System with React frontend and Node.js backend, featuring:
- 🔐 Authentication with JWT
- 📦 Order management
- 🚚 Shipper tracking
- 🗺️ Route visualization with maps
- 👥 User management
- 🌓 Dark/Light theme (MS Teams style)
- 🌍 Multi-language (English/Vietnamese)

## 📋 Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- A modern web browser

## 🏃 Quick Setup (5 minutes)

### Step 1: Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start the server
npm start
```
Backend will run on: **http://localhost:5000**

### Step 2: Frontend Setup
```bash
# Open a new terminal
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```
Frontend will run on: **http://localhost:3000**

### Step 3: Login
1. Open **http://localhost:3000** in your browser
2. Use these credentials:
   - **Username**: `admin`
   - **Password**: `password123`

## 🎯 What You Can Do

### 1. Dashboard
- View statistics (total orders, active shippers, revenue)
- Monitor recent activities

### 2. Orders
- Create new orders
- Assign shippers
- Track status
- Filter by status

### 3. Shippers
- Manage delivery personnel
- Track ratings and deliveries
- Update vehicle information

### 4. Routes
- View delivery routes on interactive map
- Track start/end points
- Monitor waypoints

### 5. Users (Admin only)
- Create/edit users
- Assign roles and permissions
- Manage access

### 6. Settings
- Switch between Dark/Light mode
- Change language (EN/VI)
- View profile

## 🔑 Default Accounts

| Role | Username | Password | Permissions |
|------|----------|----------|-------------|
| Admin | admin | password123 | Full access |
| Shipper | shipper1 | password123 | Orders, Routes |
| Customer | customer1 | password123 | View orders |

## 📁 Project Structure

```
OrderManagement/
├── backend/              # Node.js + Express API
│   ├── controllers/      # Business logic
│   ├── routes/          # API endpoints
│   ├── data/            # JSON database
│   └── server.js        # Entry point
│
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── redux/       # State management
│   │   ├── services/    # API calls
│   │   ├── styles/      # CSS (MS Teams theme)
│   │   └── i18n/        # Translations
│   └── package.json
│
└── README.md           # Full documentation
```

## 🛠️ Tech Stack

**Frontend:**
- React 18 + Redux + Redux Saga
- React Router 6
- i18next (multi-language)
- Leaflet (maps)
- Vite

**Backend:**
- Node.js + Express
- JWT authentication
- bcryptjs (password hashing)
- JSON file storage

## 🎨 Features Highlights

### MS Teams-Inspired UI
- Clean, modern design
- Smooth transitions
- Professional color scheme
- Intuitive navigation

### Dark Mode
- Toggle between light/dark themes
- Persistent preference
- Eye-friendly colors

### Multi-language
- English and Vietnamese
- Easy to add more languages
- Full coverage (menu + content)

### Responsive Design
- Works on desktop, tablet, mobile
- Adaptive layouts
- Touch-friendly

## 🔧 Configuration

### Backend (.env)
```env
PORT=5000
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

**Port already in use?**
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change `port` in `frontend/vite.config.js`

**Can't login?**
- Ensure backend is running
- Check console for errors
- Verify credentials

**Map not showing?**
- Check internet connection (OpenStreetMap requires internet)
- Check browser console for errors

## 📚 Next Steps

1. Explore the **Dashboard** to see overall statistics
2. Try creating an **Order** with pickup/delivery locations
3. Manage **Shippers** and assign them to orders
4. View **Routes** on the interactive map
5. Switch to **Dark Mode** in Settings
6. Change **Language** to Vietnamese

## 💡 Tips

- **Admin account** has full access to all features
- **Shipper account** can view and manage assigned orders
- **Customer account** can create and view their orders
- All data is stored in JSON files in `backend/data/`
- Passwords are hashed using bcrypt

## 📞 Need Help?

- Check the full [README.md](README.md) for detailed documentation
- Review the API endpoints section
- Check the backend/frontend README files

## ✅ Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can login with admin/password123
- [ ] Dashboard showing statistics
- [ ] Can create a new order
- [ ] Map displays correctly
- [ ] Dark mode works
- [ ] Language switching works

Enjoy your Order Management System! 🎉

