# 🚀 Quick Start - Order Management System

## ⚡ Setup nhanh (Copy & Paste)

### Bước 1: Tạo file .env cho Backend

```bash
cd backend
cat > .env << 'EOF'
PORT=4000
JWT_SECRET=order_management_secret_key_2026_change_in_production
NODE_ENV=development
EOF
```

### Bước 2: Tạo file .env cho Frontend

```bash
cd ../frontend
cat > .env << 'EOF'
VITE_API_URL=http://localhost:4000/api
EOF
```

### Bước 3: Start Backend

```bash
cd ../backend
npm start
```

✅ **Kết quả:** `Server is running on port 4000`

### Bước 4: Start Frontend (Terminal mới)

```bash
cd frontend
npm run dev
```

✅ **Kết quả:** `Local: http://localhost:3001/`

## 🎯 Login

1. Mở trình duyệt: **http://localhost:3001**
2. Đăng nhập:
   - **Username**: `admin`
   - **Password**: `password123`

## ✅ Checklist

- [ ] File `backend/.env` đã tạo với PORT=4000
- [ ] File `frontend/.env` đã tạo
- [ ] Backend chạy trên port 4000
- [ ] Frontend chạy trên port 3001
- [ ] Có thể login thành công

## 🔍 Test API (Optional)

```bash
# Test health
curl http://localhost:4000/api/health

# Test login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'
```

## 🐛 Nếu vẫn lỗi "address already in use"

Tìm và kill process đang dùng port:

```bash
# macOS/Linux
lsof -ti:4000 | xargs kill -9

# Hoặc đổi sang port khác (ví dụ 4001)
# Sửa trong backend/.env: PORT=4001
# Sửa trong frontend/.env: VITE_API_URL=http://localhost:4001/api
```

## 📱 Tài khoản test

| Username | Password | Role |
|----------|----------|------|
| admin | password123 | Admin - Full access |
| shipper1 | password123 | Shipper |
| customer1 | password123 | Customer |

---

**Ports đang sử dụng:**
- Backend: **4000**
- Frontend: **3001**

