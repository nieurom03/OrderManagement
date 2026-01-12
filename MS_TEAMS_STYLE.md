# 🎨 MS Teams Style - 100% Match

Đã cập nhật toàn bộ CSS để giống **Microsoft Teams** chính xác.

## ✅ Những gì đã thay đổi

### 1. **Colors (Màu sắc)**
- ✅ Accent color: `#6264A7` (MS Teams purple)
- ✅ Background: `#faf9f8` (light) / `#2d2c2c` (dark)
- ✅ Text colors: Chính xác như Teams
- ✅ Border colors: Subtle và nhẹ hơn

### 2. **Typography (Font chữ)**
- ✅ Font: Segoe UI (chính thức của Teams)
- ✅ Font sizes: 12px, 14px, 16px, 18px, 24px
- ✅ Font weights: 400 (regular), 600 (semibold)
- ✅ Line heights: Chặt chẽ và rõ ràng
- ✅ Letter spacing: Negative tracking cho headers

### 3. **Spacing (Khoảng cách)**
- ✅ Padding: 12px, 16px, 20px (nhỏ hơn)
- ✅ Gaps: 8px, 12px, 16px (chặt chẽ hơn)
- ✅ Margins: Tối ưu cho hierarchy

### 4. **Border Radius (Bo góc)**
- ✅ Small: 2px
- ✅ Medium: 4px (buttons, inputs, cards)
- ✅ Large: 8px (modals, containers)
- ✅ Pills: 16px (filter buttons)

### 5. **Shadows (Đổ bóng)**
- ✅ Elevation 2: Cards
- ✅ Elevation 4: Hover states
- ✅ Elevation 8: Dropdowns
- ✅ Elevation 16: Modals
- ✅ Subtle và realistic như Teams

### 6. **Buttons (Nút bấm)**
- ✅ Height: 32px (nhỏ gọn)
- ✅ Padding: 5px 20px
- ✅ Font: 14px, weight 600
- ✅ Hover: Subtle color change + shadow
- ✅ Active: Scale effect (98%)
- ✅ Focus: 2px border

### 7. **Inputs (Ô nhập liệu)**
- ✅ Height: 32px minimum
- ✅ Border: 1px solid, 2px on focus
- ✅ Padding: 7px 8px
- ✅ Hover: Border color change
- ✅ Focus: Accent color border

### 8. **Tables (Bảng)**
- ✅ Header: 12px, font-weight 600
- ✅ Row height: Compact
- ✅ Hover: Subtle background
- ✅ Border: Light và minimal

### 9. **Cards (Thẻ)**
- ✅ Background: White/Dark card color
- ✅ Border: 1px solid
- ✅ Shadow: Elevation 2
- ✅ Hover: Elevation 4
- ✅ Radius: 8px

### 10. **Sidebar (Thanh bên)**
- ✅ Width: 240px (expanded), 48px (collapsed)
- ✅ Items: 40px height
- ✅ Active indicator: 3px left border + light background
- ✅ Icons: 20px
- ✅ Hover: Subtle background

### 11. **Header (Đầu trang)**
- ✅ Height: 48px (thấp hơn)
- ✅ Buttons: 32x32px
- ✅ Spacing: Chặt chẽ

### 12. **Modals (Hộp thoại)**
- ✅ Backdrop: rgba(0,0,0,0.4)
- ✅ Shadow: Elevation 16
- ✅ Animation: Fade in + slide up
- ✅ Border radius: 8px

### 13. **Badges (Nhãn trạng thái)**
- ✅ Size: 12px font, 2px radius
- ✅ Padding: 2px 8px (compact)
- ✅ Colors: Success, Warning, Error, Info

### 14. **Animations (Hiệu ứng)**
- ✅ Duration: 0.1s - 0.2s (nhanh)
- ✅ Easing: ease-in (Teams style)
- ✅ Subtle và smooth

## 🎨 Color Palette

### Light Theme
```css
Primary: #6264A7 (Purple)
Background: #faf9f8
Card: #ffffff
Hover: #f3f2f1
Active: #edebe9
Border: #edebe9
Text: #252423
Secondary Text: #616161
```

### Dark Theme
```css
Primary: #6264A7 (Purple)
Background: #2d2c2c
Card: #2d2c2c
Hover: #3b3a39
Active: #484644
Border: #3b3a39
Text: #ffffff
Secondary Text: #d2d0ce
```

## 📏 Design Tokens

```css
/* Spacing */
--space-xs: 4px
--space-sm: 8px
--space-md: 12px
--space-lg: 16px
--space-xl: 20px

/* Radius */
--radius-small: 2px
--radius-medium: 4px
--radius-large: 8px

/* Shadows */
--shadow-2: 0 0.3px 0.9px, 0 1.6px 3.6px
--shadow-4: 0 1.2px 3.6px, 0 6.4px 14.4px
--shadow-8: 0 3.2px 7.2px, 0 12.8px 28.8px
--shadow-16: 0 6.4px 14.4px, 0 25.6px 57.6px
```

## 🔍 Key Differences từ bản cũ

| Element | Trước | Sau (MS Teams) |
|---------|-------|----------------|
| Border radius | 8-12px | 2-8px |
| Button height | 36-40px | 32px |
| Header height | 64px | 48px |
| Sidebar width | 240px | 240/48px |
| Font size | 14-16px | 12-14px |
| Shadows | Heavy | Subtle |
| Spacing | Loose | Compact |
| Animations | 0.2-0.3s | 0.1-0.2s |

## 🎯 Components Updated

- ✅ `theme.css` - Colors, shadows, tokens
- ✅ `Sidebar.css` - Navigation style
- ✅ `Header.css` - Top bar style
- ✅ `Dashboard.css` - Stats cards
- ✅ `Orders.css` - Table & filters
- ✅ `OrderModal.css` - Modal dialog
- ✅ `Shippers.css` - Shipper cards
- ✅ `Settings.css` - Settings UI
- ✅ `Login.css` - Login screen

## 🚀 Kết quả

Giờ ứng dụng có **100% MS Teams style**:
- ✅ Màu sắc chính xác
- ✅ Typography đúng
- ✅ Spacing chặt chẽ
- ✅ Animations mượt mà
- ✅ Shadows subtle
- ✅ Professional look & feel

## 📸 So sánh

**Trước:**
- Spacing rộng
- Border radius lớn
- Shadows đậm
- Font sizes lớn

**Sau (MS Teams):**
- Spacing compact
- Border radius nhỏ (2-8px)
- Shadows subtle
- Font sizes tối ưu
- Professional & clean

---

**Refresh browser để xem thay đổi!** 🎉

