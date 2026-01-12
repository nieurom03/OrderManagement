#!/bin/bash

echo "🚀 Setting up Order Management System..."

# Create backend .env
echo "📝 Creating backend .env file..."
cat > backend/.env << 'EOF'
PORT=4000
JWT_SECRET=order_management_secret_key_2026_change_in_production
NODE_ENV=development
EOF

# Create frontend .env
echo "📝 Creating frontend .env file..."
cat > frontend/.env << 'EOF'
VITE_API_URL=http://localhost:4000/api
EOF

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the application:"
echo ""
echo "1. Start backend (Terminal 1):"
echo "   cd backend && npm start"
echo ""
echo "2. Start frontend (Terminal 2):"
echo "   cd frontend && npm run dev"
echo ""
echo "3. Login credentials:"
echo "   Username: admin"
echo "   Password: password123"
echo ""
echo "🌐 Frontend: http://localhost:3001"
echo "🔧 Backend:  http://localhost:4000"

