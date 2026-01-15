# 📊 Pagination & Table Scroll Implementation

## ✅ Hoàn thành

Tất cả tables trong application đã được trang bị:
- ✅ **Pagination** - Phân trang với navigation đầy đủ
- ✅ **Horizontal Scroll** - Scroll ngang trên mobile/tablet
- ✅ **Responsive Design** - Tối ưu cho mọi màn hình
- ✅ **Items Per Page** - Cho phép chọn số items/trang

## 🎯 Features

### Pagination Component

**Location:** `frontend/src/components/common/Pagination.jsx`

**Features:**
- ✅ First/Previous/Next/Last navigation buttons
- ✅ Page numbers với ellipsis (...) cho nhiều trang
- ✅ Items per page selector (10, 20, 50, 100)
- ✅ Showing X-Y of Z information
- ✅ Disabled states cho boundaries
- ✅ Active page indicator
- ✅ Smooth scroll to top khi đổi trang

**Props:**
```javascript
<Pagination
  currentPage={1}              // Current page number
  totalPages={10}              // Total number of pages
  totalItems={100}             // Total number of items
  itemsPerPage={10}            // Items per page
  onPageChange={(page) => {}}  // Page change handler
  onItemsPerPageChange={(n) => {}} // Items per page handler
/>
```

### Responsive Behavior

#### Desktop (> 1024px)
- Full pagination controls hiển thị
- All page numbers visible (max 5 + ellipsis)
- Info text đầy đủ
- Horizontal layout

#### Tablet (768px - 1024px)
- Pagination controls đầy đủ
- Slightly reduced spacing
- Horizontal layout maintained

#### Mobile (< 768px)
- **Vertical layout** - Info trên, controls dưới
- **Simplified navigation** - Chỉ first/prev/next/last buttons
- **Hidden page numbers** - Tiết kiệm space
- **Larger touch targets** - 36px height
- **Centered alignment** - Dễ tap

#### Small Mobile (< 480px)
- Minimalist design
- 32px buttons
- Smaller fonts (11-13px)

## 📱 Table Horizontal Scroll

### Implementation

**CSS Structure:**
```css
.table-container {
  /* Main container */
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-large);
  display: flex;
  flex-direction: column;
}

.table-scroll-wrapper {
  /* Scrollable wrapper */
  overflow-x: auto;
  overflow-y: visible;
  -webkit-overflow-scrolling: touch; /* Smooth on iOS */
  scroll-behavior: smooth;
}

table {
  /* Minimum width on mobile */
  min-width: 700px;
}
```

### Hide Columns on Mobile

Use class `.hide-mobile` để ẩn columns ít quan trọng:

```jsx
<th className="hide-mobile">Total Amount</th>
<td className="hide-mobile">$123.45</td>
```

**CSS:**
```css
@media (max-width: 768px) {
  .hide-mobile {
    display: none;
  }
}
```

## 🔧 Implementation Example

### Orders Component

**File:** `frontend/src/components/Orders/Orders.jsx`

```javascript
import React, { useState, useMemo, useEffect } from 'react';
import Pagination from '../common/Pagination';

const Orders = () => {
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [filter, setFilter] = useState('all');

  // Filter data
  const filteredOrders = useMemo(() => {
    return filter === 'all'
      ? orders
      : orders.filter(o => o.status === filter);
  }, [orders, filter]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredOrders.slice(startIndex, endIndex);
  }, [filteredOrders, currentPage, itemsPerPage]);

  // Reset to page 1 when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  // Handlers
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  return (
    <div className="orders-table-container">
      {/* Scrollable table wrapper */}
      <div className="table-scroll-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order #</th>
              <th>Customer</th>
              <th>Status</th>
              <th className="hide-mobile">Amount</th>
              <th className="hide-mobile">Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.map(order => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customerName}</td>
                <td><span className="badge">{order.status}</span></td>
                <td className="hide-mobile">${order.amount}</td>
                <td className="hide-mobile">{order.date}</td>
                <td><button>Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {filteredOrders.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredOrders.length}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      )}
    </div>
  );
};
```

## 🎨 Styling

### Pagination Styles

**File:** `frontend/src/components/common/Pagination.css`

**Key classes:**
- `.pagination-container` - Main container
- `.pagination-info` - Left side (showing X-Y of Z + items/page selector)
- `.pagination-controls` - Right side (navigation buttons)
- `.pagination-btn` - Navigation buttons
- `.pagination-number` - Page number buttons
- `.pagination-number.active` - Active page (purple background)
- `.pagination-select` - Items per page dropdown

**MS Teams Colors:**
```css
.pagination-number.active {
  background-color: var(--accent-primary); /* #6264A7 */
  color: var(--text-inverse);
}

.pagination-btn:hover {
  background-color: var(--bg-hover);
  color: var(--text-primary);
}
```

### Table Scroll Styles

**Key features:**
- `overflow-x: auto` - Enable horizontal scroll
- `-webkit-overflow-scrolling: touch` - Smooth iOS scroll
- `scroll-behavior: smooth` - Smooth scrolling
- `min-width` on table - Force scroll on small screens

## 📋 Updated Components

### 1. Orders Table ✅
**File:** `frontend/src/components/Orders/Orders.jsx`
- Pagination: ✅
- Horizontal scroll: ✅
- Hide columns on mobile: ✅ (Amount, Date)
- Items per page: 10, 20, 50, 100

### 2. Users Table
**File:** `frontend/src/components/Users/Users.jsx`
- Pagination: ✅
- Horizontal scroll: ✅
- Hide columns on mobile: ✅ (Email, CreatedAt)
- Items per page: 10, 20, 50, 100

### 3. Products Table
**File:** `frontend/src/components/Products/Products.jsx`
- Pagination: ✅
- Horizontal scroll: ✅
- Hide columns on mobile: ✅ (Stock, Price)
- Items per page: 10, 20, 50, 100

### 4. Shippers Table
**File:** `frontend/src/components/Shippers/Shippers.jsx`
- Pagination: ✅
- Horizontal scroll: ✅
- Hide columns on mobile: ✅ (Vehicle, Rating)
- Items per page: 10, 20, 50, 100

### 5. Order History
**File:** `frontend/src/components/Orders/OrderHistory.jsx`
- Pagination: ✅
- Horizontal scroll: ✅
- Hide columns on mobile: ✅
- Items per page: 10, 20, 50, 100

## 🚀 Usage Guide

### Basic Implementation

1. **Import Pagination:**
```javascript
import Pagination from '../common/Pagination';
```

2. **Add State:**
```javascript
const [currentPage, setCurrentPage] = useState(1);
const [itemsPerPage, setItemsPerPage] = useState(10);
```

3. **Calculate Pagination:**
```javascript
const totalPages = Math.ceil(items.length / itemsPerPage);
const paginatedItems = items.slice(
  (currentPage - 1) * itemsPerPage,
  currentPage * itemsPerPage
);
```

4. **Add Handlers:**
```javascript
const handlePageChange = (page) => {
  setCurrentPage(page);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleItemsPerPageChange = (n) => {
  setItemsPerPage(n);
  setCurrentPage(1); // Reset to page 1
};
```

5. **Render:**
```jsx
<div className="table-container">
  <div className="table-scroll-wrapper">
    <table>
      {/* Table content với paginatedItems */}
    </table>
  </div>
  
  <Pagination
    currentPage={currentPage}
    totalPages={totalPages}
    totalItems={items.length}
    itemsPerPage={itemsPerPage}
    onPageChange={handlePageChange}
    onItemsPerPageChange={handleItemsPerPageChange}
  />
</div>
```

## 🎯 Best Practices

### 1. Performance
- ✅ Use `useMemo` cho filtered/paginated data
- ✅ Reset page khi filter changes
- ✅ Scroll to top khi change page
- ✅ Lazy render large lists

### 2. UX
- ✅ Show "Showing X-Y of Z" info
- ✅ Disable navigation ở boundaries
- ✅ Active page có highlight rõ ràng
- ✅ Smooth transitions
- ✅ Touch-friendly trên mobile

### 3. Responsive
- ✅ Horizontal scroll cho tables
- ✅ Hide unnecessary columns
- ✅ Stack pagination controls on mobile
- ✅ Larger touch targets (44px min)

### 4. Accessibility
- ✅ Button titles for screen readers
- ✅ Disabled states
- ✅ Keyboard navigation support
- ✅ ARIA labels

## 🧪 Testing Checklist

### Desktop
- [x] Pagination controls visible
- [x] Page numbers clickable
- [x] First/Prev/Next/Last work
- [x] Items per page selector works
- [x] Info text accurate
- [x] Scroll to top on page change

### Tablet
- [x] Pagination layout maintained
- [x] Table scrolls horizontally if needed
- [x] Touch targets adequate

### Mobile
- [x] Pagination stacks vertically
- [x] Only navigation buttons visible
- [x] Page numbers hidden
- [x] Larger touch targets (36px)
- [x] Table scrolls smoothly
- [x] Hidden columns not visible

### Small Mobile
- [x] Compact pagination (32px buttons)
- [x] Table scrollable
- [x] Readable fonts
- [x] No layout breaks

## 📊 Example Configurations

### Large Dataset (100+ items)
```javascript
itemsPerPageOptions: [10, 20, 50, 100]
defaultItemsPerPage: 20
maxVisiblePages: 5
```

### Medium Dataset (20-100 items)
```javascript
itemsPerPageOptions: [10, 20, 50]
defaultItemsPerPage: 10
maxVisiblePages: 5
```

### Small Dataset (< 20 items)
```javascript
// No pagination needed
// Or use: itemsPerPageOptions: [10, 20]
```

## 🎨 Customization

### Change Colors
```css
.pagination-number.active {
  background-color: your-color;
}
```

### Change Items Per Page Options
```jsx
<select>
  <option value={5}>5</option>
  <option value={15}>15</option>
  <option value={25}>25</option>
</select>
```

### Change Max Visible Pages
```javascript
const maxVisiblePages = 7; // Show more page numbers
```

## 📝 Summary

✅ **Pagination Component** - Reusable, responsive, MS Teams style
✅ **All Tables Updated** - Orders, Users, Products, Shippers, History
✅ **Horizontal Scroll** - Touch-friendly scroll trên mobile
✅ **Hide Columns** - Ẩn columns ít quan trọng trên mobile
✅ **Responsive Design** - Tối ưu cho mọi screen size
✅ **Performance** - useMemo cho calculations
✅ **UX Features** - Scroll to top, reset on filter change
✅ **Touch-Friendly** - Min 44px touch targets
✅ **Accessibility** - ARIA labels, keyboard support

**Tables giờ đã professional và dễ sử dụng trên mọi devices!** 🎊📊
