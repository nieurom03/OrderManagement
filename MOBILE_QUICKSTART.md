# 🚀 Mobile App Quick Start Guide

## Yêu cầu

- Node.js (v14+)
- npm hoặc yarn
- Expo CLI: `npm install -g expo-cli`
- Thiết bị để test:
  - iOS Simulator (Mac only)
  - Android Emulator
  - Điện thoại thật (khuyên dùng)

## Bước 1: Cài đặt Dependencies

```bash
cd mobile
npm install
```

## Bước 2: Cấu hình API URL

### Tìm địa chỉ IP máy tính

**Mac/Linux:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Windows:**
```bash
ipconfig
```

Ví dụ: `192.168.1.6`

### Cập nhật file cấu hình

Mở `mobile/src/config/api.js` và thay đổi:

```javascript
// Thay 192.168.1.6 bằng IP máy tính của bạn
export const API_URL = 'http://192.168.1.6:4000/api/mobile';
```

**Lưu ý:**
- iOS Simulator: dùng `http://localhost:4000/api/mobile`
- Android Emulator: dùng `http://10.0.2.2:4000/api/mobile`
- Điện thoại thật: dùng IP máy tính (ví dụ: `http://192.168.1.6:4000/api/mobile`)

## Bước 3: Start Backend Server

```bash
cd backend
node server.js
```

Kiểm tra backend đang chạy:
```bash
curl http://localhost:4000/api/health
```

## Bước 4: Start Mobile App

```bash
cd mobile
npx expo start
```

## Bước 5: Chạy trên Thiết bị

Sau khi Expo start, bạn sẽ thấy QR code và các options:

### A. iOS Simulator (chỉ Mac)

Nhấn phím `i` trong terminal

### B. Android Emulator

1. Mở Android Emulator trước
2. Nhấn phím `a` trong terminal

### C. Điện thoại thật (Khuyên dùng)

**iOS:**
1. Cài app **Expo Go** từ App Store
2. Mở Camera app
3. Quét QR code
4. Tap vào notification để mở

**Android:**
1. Cài app **Expo Go** từ Play Store
2. Mở Expo Go app
3. Tap "Scan QR Code"
4. Quét QR code

**Lưu ý quan trọng:**
- Điện thoại và máy tính phải **cùng mạng WiFi**
- Tắt VPN nếu có
- Kiểm tra firewall không chặn port 4000

## Bước 6: Login

```
Username: shipper1
Password: password123
```

## 🎉 Hoàn tất!

App sẽ hiển thị:
- **Dashboard**: Thống kê đơn hàng
- **Orders**: Danh sách đơn hàng
- **Profile**: Thông tin shipper

## 🐛 Xử lý lỗi thường gặp

### Lỗi: Cannot connect to backend

**Nguyên nhân:** App không kết nối được backend

**Giải pháp:**

1. **Kiểm tra backend đang chạy:**
   ```bash
   curl http://localhost:4000/api/health
   ```

2. **Kiểm tra IP đúng:**
   - Chạy lại lệnh tìm IP
   - Cập nhật `mobile/src/config/api.js`

3. **Kiểm tra cùng mạng:**
   - Điện thoại và máy tính phải cùng WiFi
   - Tắt VPN

4. **Kiểm tra firewall:**
   ```bash
   # Mac - Cho phép port 4000
   # System Preferences → Security & Privacy → Firewall → Firewall Options
   # Cho phép Node.js
   ```

5. **Test từ điện thoại:**
   - Mở browser trên điện thoại
   - Truy cập: `http://192.168.1.6:4000/api/health`
   - Nếu thấy JSON response → Backend OK
   - Nếu không load → Vấn đề về network/firewall

### Lỗi: Login failed

1. **Kiểm tra credentials:**
   - Username: `shipper1`
   - Password: `password123`

2. **Kiểm tra backend logs:**
   - Xem terminal backend có báo lỗi gì không

3. **Kiểm tra API URL:**
   - Mở `mobile/src/config/api.js`
   - Đảm bảo URL đúng với IP máy tính

### Lỗi: Maps không hiển thị

**Android:** Maps hoạt động tự động với Expo

**iOS:** Maps hoạt động tự động với Expo

Nếu vẫn không hiển thị:
1. Kiểm tra order có `pickupLat`, `pickupLng`, `deliveryLat`, `deliveryLng`
2. Scroll xuống xem map (có thể bị che bởi nội dung trên)

### App bị crash

1. **Clear cache:**
   ```bash
   cd mobile
   npx expo start -c
   ```

2. **Reinstall dependencies:**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **Reinstall app:**
   - Xóa app khỏi điện thoại
   - Scan QR code lại

### Expo không start

1. **Cài lại Expo CLI:**
   ```bash
   npm install -g expo-cli
   ```

2. **Clear Expo cache:**
   ```bash
   expo start -c
   ```

## 📱 Tips sử dụng

### Hot Reload

- Code thay đổi → App tự động reload
- Không cần restart Expo

### Shake để Debug (điện thoại thật)

- Lắc điện thoại → Menu debug hiện ra
- Chọn "Reload" để refresh app
- Chọn "Toggle Performance Monitor" để xem FPS

### Expo DevTools

Sau khi `expo start`, mở browser:
- URL: `http://localhost:19002`
- Xem logs, device info, publish, etc.

## 🎯 Tính năng chính

### Dashboard
- Xem thống kê đơn hàng
- Quick actions
- Pull down để refresh

### Orders
- Filter: All / Pending / Active / Completed
- Xem chi tiết đơn hàng
- Pull down để refresh

### Order Detail
- Thông tin đầy đủ
- Map hiển thị route
- Accept order (pending)
- Complete order (in progress)

### Profile
- Thông tin cá nhân
- Logout

## 📖 Tài liệu chi tiết

Xem thêm:
- `mobile/README.md` - Chi tiết kỹ thuật
- `MOBILE_APP.md` - Tổng quan implementation

## 🆘 Cần hỗ trợ?

1. Check backend logs
2. Check Expo terminal logs
3. Check network connectivity
4. Verify API URL configuration

## 🚀 Next Steps

Sau khi app chạy OK:
- Test các tính năng
- Accept và complete orders
- Xem map navigation
- Test pull to refresh
- Test logout/login

Enjoy! 🎉

