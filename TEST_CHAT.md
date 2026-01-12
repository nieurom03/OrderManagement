# 🧪 Test Chat Feature - Quick Guide

## Bước 1: Khởi Động Hệ Thống

### Backend (Terminal 1)
```bash
cd backend
node server.js
```

Đợi đến khi thấy:
```
✅ Server running on port 4000
```

### Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```

Đợi đến khi thấy:
```
  ➜  Local:   http://localhost:3001/
```

---

## Bước 2: Đăng Nhập

### Tab 1: Admin User
1. Mở browser tại `http://localhost:3001`
2. Đăng nhập với:
   - Username: `admin`
   - Password: `password123`

### Tab 2: Shipper User (Incognito/Private Mode)
1. Mở Incognito/Private window
2. Truy cập `http://localhost:3001`
3. Đăng nhập với:
   - Username: `shipper1`
   - Password: `password123`

---

## Bước 3: Test Chat

### Tab 1 (Admin)
1. Click vào menu **"Chat"** ở sidebar (hoặc icon chat ở Header)
2. Bạn sẽ thấy danh sách contacts (nếu đã có tin nhắn sample)
3. Click vào **"Shipper One"** trong danh sách
4. Nhập tin nhắn: "Xin chào! Đơn hàng ORD-001 đã sẵn sàng để lấy hàng"
5. Nhấn Enter hoặc click nút Send

### Tab 2 (Shipper)
1. Click vào menu **"Chat"**
2. Sau 3 giây, tin nhắn từ Admin sẽ xuất hiện
3. Click vào **"Admin User"**
4. Badge đỏ (unread count) sẽ biến mất
5. Nhập tin nhắn: "Cảm ơn! Tôi sẽ đến lấy hàng trong 10 phút"
6. Nhấn Send

### Tab 1 (Admin)
1. Sau 3 giây, tin nhắn từ Shipper sẽ xuất hiện tự động
2. Kiểm tra Header: Badge đỏ hiển thị số "1"
3. Click vào conversation để đánh dấu đã đọc
4. Badge sẽ biến mất

---

## Bước 4: Test Real-time Updates

### Real-time Message Polling
1. Giữ cả 2 tabs mở
2. Gửi tin nhắn từ Tab 1
3. Sau tối đa 3 giây, tin nhắn sẽ xuất hiện ở Tab 2
4. Không cần refresh page!

### Unread Count Badge
1. Gửi tin nhắn từ Tab 1
2. Ở Tab 2, kiểm tra Header
3. Badge đỏ sẽ xuất hiện với số "1"
4. Click vào Chat để mở conversation
5. Badge sẽ tự động biến mất

---

## Bước 5: Test UI Features

### Contact List
- ✅ Avatar circle với initial letter
- ✅ Tên người dùng và role
- ✅ Last message preview
- ✅ Thời gian tin nhắn cuối
- ✅ Unread badge (số đỏ)
- ✅ Active state (purple border)
- ✅ Hover effect (background color)

### Chat Interface
- ✅ Messages sent: Purple bubble, right side
- ✅ Messages received: Gray bubble, left side
- ✅ Timestamp hiển thị dưới mỗi tin nhắn
- ✅ Auto-scroll to bottom khi có tin nhắn mới
- ✅ Input field với Send button
- ✅ Enter key để gửi tin nhắn

### Header Badge
- ✅ Icon chat với badge đỏ
- ✅ Hiển thị số tin nhắn chưa đọc
- ✅ Animation pulse
- ✅ Click để navigate to Chat page

---

## Bước 6: Test Dark Mode

### Switch to Dark Mode
1. Click icon **Dark Mode** ở Header
2. Theme sẽ chuyển sang dark
3. Chat interface sẽ tự động adapt:
   - Background: Dark gray
   - Text: Light gray
   - Sent messages: Vẫn purple
   - Received messages: Darker gray

---

## Bước 7: Test Multi-language

### Switch to Vietnamese
1. Click **Settings** ở Header
2. Chọn Language: **Tiếng Việt**
3. Menu "Chat" → "Trò Chuyện"
4. Placeholder: "Type a message..." → "Nhập tin nhắn..."

---

## 🧪 API Testing với curl

### 1. Login để lấy token
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {...}
}
```

### 2. Get Chat Contacts
```bash
TOKEN="<your_token_here>"
curl http://localhost:4000/api/chat/contacts \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Get Conversation
```bash
curl http://localhost:4000/api/chat/conversation/user-2 \
  -H "Authorization: Bearer $TOKEN"
```

### 4. Send Message
```bash
curl -X POST http://localhost:4000/api/chat/send \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"receiverId":"user-2","message":"Hello from API!"}'
```

### 5. Get Unread Count
```bash
curl http://localhost:4000/api/chat/unread-count \
  -H "Authorization: Bearer $TOKEN"
```

### 6. Mark as Read
```bash
curl -X POST http://localhost:4000/api/chat/mark-read \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"otherUserId":"user-2"}'
```

---

## 📊 Expected Results

### ✅ Success Indicators
- [x] Chat menu hiển thị trong sidebar
- [x] Chat icon ở Header có badge
- [x] Contact list hiển thị users
- [x] Messages hiển thị đúng format
- [x] Real-time updates sau 3 giây
- [x] Unread badge cập nhật chính xác
- [x] Dark mode hoạt động
- [x] Multi-language hoạt động
- [x] MS Teams styling chính xác

### ❌ Common Issues

#### Issue: Chat menu không hiển thị
**Solution**: 
- Kiểm tra `backend/data/menu.json` đã có entry "chat"
- Restart backend server

#### Issue: Messages không cập nhật real-time
**Solution**:
- Check browser console cho errors
- Verify backend server đang chạy
- Check network tab trong DevTools

#### Issue: Badge không hiển thị
**Solution**:
- Login lại để trigger fetch
- Check Redux DevTools state.chat.unreadCount
- Verify API `/api/chat/unread-count` returns correct data

#### Issue: Styling không giống MS Teams
**Solution**:
- Clear browser cache
- Hard refresh (Cmd+Shift+R / Ctrl+Shift+F5)
- Check `theme.css` loaded correctly

---

## 🎬 Demo Scenario

### Scenario: Admin giao việc cho Shipper

**Step 1**: Admin creates order
```
Admin → Dashboard → Orders → Create Order
- Customer: Nguyễn Văn A
- Pickup: 123 Nguyễn Huệ, Q1
- Delivery: 456 Lê Lợi, Q3
```

**Step 2**: Admin assigns shipper và chat
```
Admin → Orders → Assign Shipper: Shipper One → Save
Admin → Chat → Select "Shipper One"
Admin sends: "Đơn hàng #ORD-xxx đã được assign cho bạn. Vui lòng lấy hàng tại 123 Nguyễn Huệ, Q1"
```

**Step 3**: Shipper nhận tin nhắn và xác nhận
```
Shipper → Chat (Badge shows 1 unread)
Shipper clicks conversation
Shipper reads message (badge disappears)
Shipper sends: "Đã nhận! Tôi sẽ đến lấy hàng trong 15 phút"
```

**Step 4**: Shipper cập nhật trạng thái
```
Shipper → Orders → Update Status: In Progress
Shipper → Chat → Send: "Đã lấy hàng, đang trên đường giao cho khách"
```

**Step 5**: Hoàn thành và feedback
```
Shipper → Orders → Update Status: Completed
Shipper → Chat → Send: "Đã giao hàng thành công! Khách đã ký nhận"
Admin → Chat → Send: "Cảm ơn! Bạn đã làm tốt 👍"
```

---

## 📸 Screenshots (Expected UI)

### Chat Sidebar
```
┌─────────────────────────┐
│ 💬 Chat                │
├─────────────────────────┤
│  [S] Shipper One      ①│
│      Đã giao hàng...    │
│      10:30 AM           │
├─────────────────────────┤
│  [C] Customer One       │
│      Cảm ơn bạn!        │
│      Yesterday          │
└─────────────────────────┘
```

### Chat Messages
```
┌───────────────────────────────────┐
│ [S] Shipper One - Shipper         │
├───────────────────────────────────┤
│                                   │
│  Chào admin!             [10:00] │
│                                   │
│        [Đã nhận!]         [10:05]│
│                                   │
│  Đang giao hàng...       [10:15] │
│                                   │
│        [Cảm ơn!]          [10:20]│
│                                   │
├───────────────────────────────────┤
│ Type a message...          [Send]│
└───────────────────────────────────┘
```

---

## ✨ Pro Tips

1. **Multiple Conversations**: Mở nhiều users để test chat between different roles
2. **Browser DevTools**: Sử dụng Redux DevTools để xem state changes
3. **Network Tab**: Monitor API calls và polling intervals
4. **Console Logs**: Check for any errors or warnings
5. **Performance**: Verify polling không gây lag cho UI

---

## 🎉 Checklist

Test các tính năng sau:
- [ ] Login multiple users
- [ ] Send messages between users
- [ ] Real-time message updates
- [ ] Unread badge updates
- [ ] Mark as read functionality
- [ ] Contact list sorting
- [ ] Dark mode compatibility
- [ ] Multi-language support
- [ ] Auto-scroll to new messages
- [ ] Enter key to send
- [ ] Empty message validation
- [ ] Long message text wrap
- [ ] Timestamp formatting
- [ ] API error handling
- [ ] Logout and data persistence

---

**Happy Testing! 🚀**

