# 🔧 Fix Login Issue

## Vấn đề hiện tại

Có 2 vấn đề cần sửa:
1. **Frontend compile error** - Conflict tên `Routes` trong App.jsx (✅ ĐÃ SỬA)
2. **Backend chưa có file .env** - Cần tạo file môi trường

## Giải pháp

### Bước 1: Tạo file .env cho Backend

```bash
cd backend
```

Tạo file `.env` với nội dung:
```env
PORT=8000
JWT_SECRET=order_management_secret_key_2026_change_in_production
NODE_ENV=development
```

**Hoặc chạy lệnh này:**
```bash
cat > .env << 'EOF'
PORT=8000
JWT_SECRET=order_management_secret_key_2026_change_in_production
NODE_ENV=development
EOF
```

### Bước 2: Tạo file .env cho Frontend

```bash
cd frontend
```

Tạo file `.env` với nội dung:
```env
VITE_API_URL=http://localhost:8000/api
```

**Hoặc chạy lệnh này:**
```bash
cat > .env << 'EOF'
VITE_API_URL=http://localhost:8000/api
EOF
```

### Bước 3: Install dependencies (nếu chưa)

```bash
# Backend
cd backend
npm install

# Frontend  
cd frontend
npm install
```

### Bước 4: Khởi động Backend

```bash
cd backend
npm start
```

Bạn sẽ thấy: `Server is running on port 8000`

### Bước 5: Khởi động Frontend (Terminal mới)

```bash
cd frontend
npm run dev
```

Bạn sẽ thấy: `Local: http://localhost:3001/`

### Bước 6: Đăng nhập

1. Mở trình duyệt: `http://localhost:3001`
2. Nhập:
   - **Username**: `admin`
   - **Password**: `password123`

## Kiểm tra Backend có chạy không

Mở terminal và test API:

```bash
curl http://localhost:8000/api/health
```

Kết quả đúng:
```json
{"status":"OK","message":"Server is running"}
```

## Test login API trực tiếp

```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'
```

Nếu thành công, bạn sẽ nhận được token:
```json
{
  "token": "eyJhbGc...",
  "user": {
    "id": "user-1",
    "username": "admin",
    "email": "admin@example.com",
    "fullName": "Admin User",
    "role": "admin",
    "permissions": [...]
  }
}
```

## Nếu vẫn lỗi

### Lỗi 1: "Cannot find module 'bcryptjs'"
```bash
cd backend
npm install bcryptjs
```

### Lỗi 2: "Invalid credentials"
Password hash có thể sai. Chạy script này để generate hash mới:

```bash
cd backend
node generateHash.js
```

Copy hash mới vào file `backend/data/users.json`

### Lỗi 3: Frontend không connect được Backend
Kiểm tra:
1. Backend đang chạy trên port 8000
2. File `frontend/.env` có đúng URL: `VITE_API_URL=http://localhost:8000/api`
3. Restart frontend sau khi tạo .env file

### Lỗi 4: CORS error
Backend đã có CORS enabled, nhưng nếu vẫn lỗi, check console trong browser (F12)

## Quick Setup Script

Hoặc dùng script tự động:

```bash
chmod +x setup.sh
./setup.sh
```

## Tài khoản mặc định

| Username | Password | Role |
|----------|----------|------|
| admin | password123 | Admin |
| shipper1 | password123 | Shipper |
| customer1 | password123 | Customer |

## Checklist

- [ ] File `backend/.env` đã tạo với JWT_SECRET
- [ ] File `frontend/.env` đã tạo với API URL
- [ ] Backend running on port 8000
- [ ] Frontend running on port 3001
- [ ] Test health API thành công
- [ ] Test login API thành công
- [ ] Có thể login qua UI

---

**Lưu ý:** Sau khi tạo file `.env`, nhớ restart lại cả backend và frontend!

