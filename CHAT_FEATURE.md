# 💬 Chức Năng Chat - Hướng Dẫn Sử Dụng

## Tổng Quan

Chức năng Chat cho phép các thành viên trong hệ thống (Admin, Shipper, Customer) trò chuyện trực tiếp với nhau. Tin nhắn được lưu trữ trong file JSON và cập nhật real-time thông qua polling.

---

## 🎯 Tính Năng Chính

### 1. **Danh Sách Liên Hệ (Contact List)**
- Hiển thị danh sách người dùng đã từng trò chuyện
- Hiển thị tin nhắn cuối cùng và thời gian
- Badge đỏ hiển thị số tin nhắn chưa đọc
- Sắp xếp theo thời gian tin nhắn mới nhất

### 2. **Giao Diện Trò Chuyện (Chat Interface)**
- Giao diện giống MS Teams 100%
- Tin nhắn gửi đi (màu xanh, bên phải)
- Tin nhắn nhận về (màu xám, bên trái)
- Hiển thị thời gian tin nhắn
- Tự động cuộn xuống tin nhắn mới nhất

### 3. **Real-time Updates**
- Polling mỗi 3 giây để cập nhật tin nhắn mới
- Polling mỗi 5 giây để cập nhật unread count ở Header
- Tự động đánh dấu đã đọc khi mở cuộc trò chuyện

### 4. **Notification Badge**
- Badge đỏ ở Header hiển thị tổng số tin nhắn chưa đọc
- Animation pulse để thu hút sự chú ý
- Hiển thị "99+" nếu có hơn 99 tin nhắn chưa đọc

---

## 📁 Cấu Trúc File

### Backend
```
backend/
├── data/
│   └── messages.json           # Lưu trữ tin nhắn
├── controllers/
│   └── chatController.js       # Controller xử lý logic chat
└── routes/
    └── chatRoutes.js           # API routes cho chat
```

### Frontend
```
frontend/src/
├── components/Chat/
│   ├── Chat.jsx                # Component chính
│   └── Chat.css                # Styling MS Teams
├── redux/
│   ├── actions/chatActions.js
│   ├── reducers/chatReducer.js
│   ├── sagas/chatSaga.js
│   └── selectors/chatSelectors.js
```

---

## 🔌 API Endpoints

### 1. Lấy Danh Sách Contacts
```
GET /api/chat/contacts
Headers: Authorization: Bearer <token>

Response:
[
  {
    "id": "user-2",
    "fullName": "Shipper One",
    "username": "shipper1",
    "role": "shipper",
    "lastMessage": "Cảm ơn admin!",
    "lastMessageTime": "2026-01-12T08:02:00.000Z",
    "unreadCount": 2
  }
]
```

### 2. Lấy Cuộc Trò Chuyện
```
GET /api/chat/conversation/:otherUserId
Headers: Authorization: Bearer <token>

Response:
[
  {
    "id": "msg-1",
    "senderId": "user-1",
    "senderName": "Admin User",
    "receiverId": "user-2",
    "receiverName": "Shipper One",
    "message": "Chào bạn!",
    "timestamp": "2026-01-12T08:00:00.000Z",
    "read": true
  }
]
```

### 3. Gửi Tin Nhắn
```
POST /api/chat/send
Headers: Authorization: Bearer <token>
Body:
{
  "receiverId": "user-2",
  "message": "Xin chào!"
}

Response:
{
  "id": "msg-123",
  "senderId": "user-1",
  "senderName": "Admin User",
  "receiverId": "user-2",
  "receiverName": "Shipper One",
  "message": "Xin chào!",
  "timestamp": "2026-01-12T10:00:00.000Z",
  "read": false
}
```

### 4. Đánh Dấu Đã Đọc
```
POST /api/chat/mark-read
Headers: Authorization: Bearer <token>
Body:
{
  "otherUserId": "user-2"
}

Response:
{
  "message": "Messages marked as read"
}
```

### 5. Lấy Số Tin Nhắn Chưa Đọc
```
GET /api/chat/unread-count
Headers: Authorization: Bearer <token>

Response:
{
  "unreadCount": 5
}
```

---

## 💾 Cấu Trúc JSON Data

### messages.json
```json
[
  {
    "id": "msg-1",
    "senderId": "user-1",
    "senderName": "Admin User",
    "receiverId": "user-2",
    "receiverName": "Shipper One",
    "message": "Chào bạn, đơn hàng ORD-2026-001 đã sẵn sàng!",
    "timestamp": "2026-01-12T08:00:00.000Z",
    "read": true
  }
]
```

**Giải thích các field:**
- `id`: Unique ID cho tin nhắn (msg-uuid)
- `senderId`: ID người gửi
- `senderName`: Tên người gửi
- `receiverId`: ID người nhận
- `receiverName`: Tên người nhận
- `message`: Nội dung tin nhắn
- `timestamp`: Thời gian gửi (ISO 8601)
- `read`: Trạng thái đã đọc (true/false)

---

## 🎨 UI/UX Features

### 1. **MS Teams Design**
- Color palette giống MS Teams
- Typography: Segoe UI, -apple-system
- Border radius: 4px
- Shadows: subtle elevation
- Hover effects: smooth transitions

### 2. **Chat Bubble Styles**
- Sent messages: Purple background (#6264A7), white text
- Received messages: Light gray background
- Rounded corners with asymmetric bottom corners
- Max width: 60% of container

### 3. **Contact List Styles**
- Avatar circle với initial letter
- Active state: Purple left border
- Hover state: Light background
- Unread badge: Red circle với white text

### 4. **Responsive Design**
- Fixed sidebar width: 320px
- Flexible main chat area
- Scrollable message list
- Fixed input at bottom

---

## 🚀 Cách Sử Dụng

### 1. Truy Cập Chat
- Click vào menu "Chat" ở sidebar
- Hoặc click vào icon chat ở Header

### 2. Bắt Đầu Trò Chuyện
- Chọn contact từ danh sách bên trái
- Cuộc trò chuyện sẽ hiển thị ở bên phải
- Tin nhắn chưa đọc sẽ được đánh dấu tự động

### 3. Gửi Tin Nhắn
- Nhập tin nhắn vào ô input
- Nhấn Enter hoặc click nút Send
- Tin nhắn sẽ xuất hiện ngay lập tức

### 4. Theo Dõi Tin Nhắn Mới
- Badge đỏ ở Header hiển thị số tin nhắn chưa đọc
- Contact list hiển thị badge cho mỗi conversation
- Tin nhắn mới tự động cập nhật mỗi 3 giây

---

## ⚙️ Configuration

### Polling Intervals
```javascript
// Chat component - Message polling
const CHAT_POLL_INTERVAL = 3000; // 3 seconds

// Header component - Unread count polling
const UNREAD_COUNT_POLL_INTERVAL = 5000; // 5 seconds
```

### Tùy Chỉnh Intervals
Để thay đổi tần suất cập nhật, edit file:
- **Chat messages**: `frontend/src/components/Chat/Chat.jsx` (line 37)
- **Unread count**: `frontend/src/components/Layout/Header.jsx` (line 23)

---

## 🔐 Authentication

Tất cả API endpoints yêu cầu JWT token:
```javascript
Authorization: Bearer <jwt_token>
```

Token được tự động thêm vào header bởi axios interceptor trong `frontend/src/services/api.js`.

---

## 📊 Data Flow

```
User Action (Send Message)
    ↓
Redux Action (sendMessageRequest)
    ↓
Redux Saga (sendMessageSaga)
    ↓
API Call (POST /api/chat/send)
    ↓
Backend Controller (chatController.sendMessage)
    ↓
Save to messages.json
    ↓
Response to Frontend
    ↓
Redux Reducer (SEND_MESSAGE_SUCCESS)
    ↓
UI Updates
```

---

## 🐛 Troubleshooting

### Tin nhắn không cập nhật real-time
- Kiểm tra console log xem có lỗi API không
- Xác nhận backend đang chạy trên port 4000
- Kiểm tra JWT token còn hạn

### Badge không hiển thị số tin nhắn chưa đọc
- Refresh page để trigger initial fetch
- Kiểm tra `/api/chat/unread-count` API response
- Xem Redux DevTools để xác nhận state

### Styling không giống MS Teams
- Clear browser cache
- Kiểm tra `theme.css` đã load đúng variables
- Verify dark mode đang hoạt động

---

## 🎯 Future Enhancements

### Có thể thêm trong tương lai:
1. **WebSocket Integration** - Real-time messaging thay vì polling
2. **Typing Indicators** - Hiển thị khi người khác đang gõ
3. **File Attachments** - Gửi hình ảnh, file
4. **Group Chat** - Chat nhóm nhiều người
5. **Message Search** - Tìm kiếm trong lịch sử chat
6. **Message Reactions** - Emoji reactions
7. **Voice Messages** - Ghi âm và gửi
8. **Read Receipts** - Xem ai đã đọc tin nhắn
9. **Push Notifications** - Thông báo desktop/mobile
10. **Message Editing/Deletion** - Sửa/xóa tin nhắn đã gửi

---

## 📝 Notes

- Tin nhắn được lưu vĩnh viễn trong `messages.json`
- Không có giới hạn số lượng tin nhắn
- Cần định kỳ backup `messages.json`
- Nên implement pagination nếu tin nhắn quá nhiều
- Cân nhắc migrate sang database (MongoDB/PostgreSQL) khi scale

---

## 👥 Credits

Developed with ❤️ for Order Management System
- Design: Microsoft Teams inspired
- Architecture: Redux + Saga pattern
- Storage: JSON file-based

