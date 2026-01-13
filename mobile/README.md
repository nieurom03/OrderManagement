# Shipper Mobile App (React Native)

Mobile application for delivery drivers (shippers) built with React Native and Expo.

## 📱 Features

- **Authentication**: Secure login for shippers
- **Dashboard**: Overview of orders and statistics
- **Orders Management**: 
  - View all orders (Pending, Active, Completed)
  - Order details with map view
  - Accept new orders
  - Complete orders
- **Profile**: View and manage shipper profile
- **Real-time Updates**: Order status updates
- **Maps Integration**: Visual route display with pickup and delivery points

## 🛠 Tech Stack

- **Framework**: React Native (Expo)
- **State Management**: Redux Toolkit + Redux Saga
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **Maps**: React Native Maps
- **Storage**: AsyncStorage
- **API**: Axios

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Emulator or Physical Device

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd mobile
npm install
```

### 2. Configure API URL

Edit `src/config/api.js` and set your backend URL:

```javascript
// For iOS Simulator
export const API_URL = 'http://localhost:4000/api/mobile';

// For Android Emulator
export const API_URL = 'http://10.0.2.2:4000/api/mobile';

// For Physical Device (replace with your computer's IP)
export const API_URL = 'http://192.168.1.6:4000/api/mobile';
```

**To find your computer's IP:**
```bash
# Mac/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig
```

### 3. Start the Backend Server

Make sure the backend server is running on port 4000:
```bash
cd ../backend
node server.js
```

### 4. Start the Mobile App

```bash
cd mobile
npx expo start
```

### 5. Run on Device/Emulator

After starting Expo, you'll see a QR code and options:

- **iOS Simulator**: Press `i`
- **Android Emulator**: Press `a`
- **Physical Device**: 
  1. Install **Expo Go** app from App Store/Play Store
  2. Scan the QR code with your camera (iOS) or Expo Go app (Android)

## 👤 Demo Login Credentials

```
Username: shipper1
Password: password123
```

## 📁 Project Structure

```
mobile/
├── App.js                      # Root component
├── app.json                    # Expo configuration
├── package.json                # Dependencies
├── src/
│   ├── config/
│   │   └── api.js             # API configuration
│   ├── services/
│   │   └── api.js             # API service & interceptors
│   ├── redux/
│   │   ├── store.js           # Redux store
│   │   ├── slices/
│   │   │   ├── authSlice.js   # Auth state
│   │   │   └── orderSlice.js  # Orders state
│   │   └── sagas/
│   │       ├── index.js       # Root saga
│   │       ├── authSaga.js    # Auth side effects
│   │       └── orderSaga.js   # Orders side effects
│   ├── navigation/
│   │   ├── AppNavigator.js    # Main navigator
│   │   ├── AuthNavigator.js   # Auth stack
│   │   └── MainNavigator.js   # Main tabs
│   ├── screens/
│   │   ├── Auth/
│   │   │   └── LoginScreen.js
│   │   ├── Home/
│   │   │   └── HomeScreen.js
│   │   ├── Orders/
│   │   │   ├── OrdersScreen.js
│   │   │   └── OrderDetailScreen.js
│   │   └── Profile/
│   │       └── ProfileScreen.js
│   └── theme/
│       └── colors.js          # Color constants
```

## 🎨 Design

The app follows **Microsoft Teams** design language with:
- Purple primary color (#6264A7)
- Clean, modern UI
- Intuitive navigation
- Status-based color coding

## 📱 Screens

### 1. Login Screen
- Username/password authentication
- Demo credentials display
- Error handling

### 2. Dashboard (Home)
- Welcome message
- Order statistics (cards)
- Quick action buttons
- Pull to refresh

### 3. Orders Screen
- Filter tabs (All/Pending/Active/Completed)
- Order cards with status badges
- Navigation to order details
- Pull to refresh

### 4. Order Detail Screen
- Complete order information
- Customer details
- Pickup & delivery addresses
- Interactive map with route
- Action buttons:
  - Accept Order (for pending)
  - Complete Order (for in progress)
- Timeline/timestamps

### 5. Profile Screen
- User information display
- Settings options
- Logout functionality
- App version

## 🔌 API Endpoints

The app connects to these mobile-specific endpoints:

### Authentication
- `POST /api/mobile/auth/login` - Login (shipper only)
- `GET /api/mobile/auth/profile` - Get profile
- `PUT /api/mobile/auth/profile` - Update profile
- `POST /api/mobile/auth/change-password` - Change password

### Orders
- `GET /api/mobile/orders` - Get shipper's orders
- `GET /api/mobile/orders/:id` - Get order detail
- `POST /api/mobile/orders/:id/accept` - Accept order
- `POST /api/mobile/orders/:id/complete` - Complete order
- `PUT /api/mobile/orders/:id/status` - Update order status

## 🗺 Maps Integration

The app uses `react-native-maps` to display:
- Pickup location (blue marker)
- Delivery location (green marker)
- Route line between points
- Auto-calculated map region

## 💾 Data Persistence

- **AsyncStorage** stores:
  - Auth token
  - User profile
- **Redux** manages:
  - Authentication state
  - Orders state
  - Loading states
  - Error states

## 🔒 Security

- JWT token authentication
- Token stored in AsyncStorage
- Automatic token refresh on app start
- Auto-logout on 401 errors
- Shipper-only access restriction

## 🐛 Troubleshooting

### Cannot connect to backend

1. **Check backend is running**:
   ```bash
   curl http://localhost:4000/api/health
   ```

2. **Verify API_URL in `src/config/api.js`**:
   - iOS Simulator: Use `localhost`
   - Android Emulator: Use `10.0.2.2`
   - Physical Device: Use your computer's IP

3. **Check firewall**: Allow port 4000

4. **Same network**: Ensure device and computer are on same WiFi

### Login fails

1. **Check credentials**: Use `shipper1` / `password123`
2. **Check backend logs**: Look for auth errors
3. **Verify user role**: Only `shipper` role can login to mobile app

### Maps not showing

1. **Android**: Maps work out of the box with Expo
2. **iOS**: May need Google Maps API key for production
3. **Check coordinates**: Verify lat/lng in order data

### App crashes

1. **Clear cache**: 
   ```bash
   npx expo start -c
   ```
2. **Reinstall dependencies**:
   ```bash
   rm -rf node_modules
   npm install
   ```

## 📦 Building for Production

### iOS

```bash
eas build --platform ios
```

### Android

```bash
eas build --platform android
```

Note: You'll need to set up an Expo account and configure `eas.json`

## 🔄 Updates & Development

### Hot Reload

The app supports hot reloading. Changes to source code will automatically refresh in the app.

### Redux DevTools

For debugging Redux state, you can use:
- React Native Debugger
- Flipper

## 📄 License

This project is part of the Order Management System.

## 🤝 Support

For issues or questions:
1. Check backend is running
2. Verify API URL configuration
3. Check network connectivity
4. Review backend logs

## 🎯 Future Enhancements

- [ ] Push notifications for new orders
- [ ] Real-time location tracking
- [ ] Order history with filters
- [ ] Earnings/statistics dashboard
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Signature capture for deliveries
- [ ] Photo upload for proof of delivery
- [ ] In-app chat with customers/admin

