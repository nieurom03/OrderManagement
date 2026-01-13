# 📱 Truy Cập Từ Điện Thoại - Hướng Dẫn

## 🎯 Vấn Đề

Khi truy cập từ điện thoại, không thể login được vì:
- Backend chỉ listen trên `localhost` (127.0.0.1)
- Frontend hardcode `http://localhost:4000`
- Điện thoại không thể access `localhost` của máy tính

---

## ✅ Giải Pháp

### Bước 1: Cấu Hình Backend (Đã Fix)

Backend giờ listen trên `0.0.0.0` (tất cả network interfaces):

```javascript
// backend/server.js
const PORT = process.env.PORT || 4000;
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
  console.log(`Local access: http://localhost:${PORT}`);
  console.log(`Network access: http://192.168.1.6:${PORT}`);
});
```

### Bước 2: Cấu Hình Frontend

#### Option A: Sử Dụng IP Address (Recommended)

**Tạo file `.env.local` trong thư mục `frontend/`:**

```bash
cd frontend
cat > .env.local << 'EOF'
VITE_API_URL=http://192.168.1.6:4000/api
EOF
```

**Hoặc tạo thủ công:**
```env
# frontend/.env.local
VITE_API_URL=http://192.168.1.6:4000/api
```

#### Option B: Sử Dụng Hostname

```env
# frontend/.env.local
VITE_API_URL=http://macbook.local:4000/api
```

---

## 🚀 Khởi Động

### 1. Restart Backend
```bash
cd backend
# Stop backend nếu đang chạy
lsof -ti:4000 | xargs kill -9

# Start lại
node server.js
```

**Output sẽ hiển thị:**
```
Server is running on http://0.0.0.0:4000
Local access: http://localhost:4000
Network access: http://192.168.1.6:4000
```

### 2. Restart Frontend
```bash
cd frontend
# Stop frontend (Ctrl+C)

# Start lại để load .env.local
npm run dev
```

---

## 📱 Truy Cập Từ Điện Thoại

### 1. Kiểm Tra Cùng Mạng WiFi
- ✅ Máy tính và điện thoại phải cùng WiFi
- ✅ Kiểm tra IP máy tính: `192.168.1.6`

### 2. Truy Cập Frontend
Mở browser trên điện thoại:
```
http://192.168.1.6:3001
```

Hoặc nếu dùng hostname:
```
http://macbook.local:3001
```

### 3. Login
- Username: `admin`
- Password: `password123`

---

## 🔍 Troubleshooting

### Issue 1: Không Kết Nối Được Backend

**Check 1: Firewall**
```bash
# macOS - Allow port 4000
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --add /usr/local/bin/node
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --unblock /usr/local/bin/node
```

**Check 2: Backend đang chạy?**
```bash
lsof -i:4000
# Should show node process
```

**Check 3: Test từ điện thoại**
Mở browser trên điện thoại:
```
http://192.168.1.6:4000/api/health
```

Nếu thấy `{"status":"OK"}` → Backend OK ✅

### Issue 2: CORS Error

Nếu thấy CORS error, update backend:

```javascript
// backend/server.js
app.use(cors({
  origin: '*', // Allow all origins (for development)
  credentials: true
}));
```

### Issue 3: IP Address Thay Đổi

Nếu IP máy tính thay đổi (khi đổi WiFi):

**Check IP mới:**
```bash
ipconfig getifaddr en0
# hoặc
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Update `.env.local`:**
```env
VITE_API_URL=http://[NEW_IP]:4000/api
```

**Restart frontend:**
```bash
cd frontend
npm run dev
```

---

## 🌐 Network Configuration

### Cấu Trúc Mạng

```
┌─────────────────────────────────┐
│         WiFi Router             │
│      (192.168.1.1)              │
└────────┬────────────────┬───────┘
         │                │
    ┌────▼─────┐     ┌────▼─────┐
    │ MacBook  │     │  iPhone  │
    │192.168.1.6│    │192.168.1.x│
    │          │     │          │
    │Backend   │     │ Browser  │
    │:4000     │◄────┤ Access   │
    │          │     │          │
    │Frontend  │     │          │
    │:3001     │◄────┤          │
    └──────────┘     └──────────┘
```

### Ports

| Service | Port | Access |
|---------|------|--------|
| Backend | 4000 | http://192.168.1.6:4000 |
| Frontend | 3001 | http://192.168.1.6:3001 |

---

## 🔐 Security Notes

### Development Mode
```env
# .env.local (Development)
VITE_API_URL=http://192.168.1.6:4000/api
```

**⚠️ Chỉ dùng cho development!**
- Không secure (HTTP, không HTTPS)
- Expose trên local network
- IP có thể thay đổi

### Production Mode
```env
# .env.production
VITE_API_URL=https://api.yourdomain.com
```

**✅ Production nên:**
- Dùng HTTPS
- Có domain name
- Firewall rules
- Rate limiting
- Authentication

---

## 📝 Quick Commands

### Check IP Address
```bash
# macOS
ipconfig getifaddr en0

# Linux
hostname -I | awk '{print $1}'

# Windows
ipconfig | findstr IPv4
```

### Check Backend Status
```bash
# Is backend running?
lsof -i:4000

# Test health endpoint
curl http://192.168.1.6:4000/api/health
```

### Check Frontend Status
```bash
# Is frontend running?
lsof -i:3001

# Access from browser
open http://192.168.1.6:3001
```

### Restart Everything
```bash
# Kill all
lsof -ti:4000 | xargs kill -9
lsof -ti:3001 | xargs kill -9

# Start backend
cd backend && node server.js &

# Start frontend
cd frontend && npm run dev
```

---

## 🎯 Testing Checklist

### From Computer (localhost)
- [ ] Backend: http://localhost:4000/api/health
- [ ] Frontend: http://localhost:3001
- [ ] Login works
- [ ] All features work

### From Phone (network)
- [ ] Backend: http://192.168.1.6:4000/api/health
- [ ] Frontend: http://192.168.1.6:3001
- [ ] Login works
- [ ] All features work
- [ ] Chat works
- [ ] Products page works

---

## 💡 Alternative Solutions

### 1. Using ngrok (Public Access)
```bash
# Install ngrok
brew install ngrok

# Expose backend
ngrok http 4000

# Use ngrok URL in .env.local
VITE_API_URL=https://xxxx-xxx-xxx-xxx.ngrok.io/api
```

### 2. Using Local DNS
```bash
# Add to /etc/hosts on computer
192.168.1.6 dev.local

# Access from phone (if phone can resolve)
http://dev.local:3001
```

### 3. Using Docker
```dockerfile
# Expose ports in docker-compose.yml
ports:
  - "0.0.0.0:4000:4000"
  - "0.0.0.0:3001:3001"
```

---

## 📖 Summary

### What Changed
1. ✅ Backend listen on `0.0.0.0` instead of `localhost`
2. ✅ Frontend use IP address in `.env.local`
3. ✅ Both services accessible from network

### How to Use
1. Create `frontend/.env.local` with your IP
2. Restart backend and frontend
3. Access from phone: `http://192.168.1.6:3001`
4. Login and test all features

### Current IP
```
Computer IP: 192.168.1.6
Backend: http://192.168.1.6:4000
Frontend: http://192.168.1.6:3001
```

---

**Giờ có thể truy cập từ điện thoại!** 📱✅

