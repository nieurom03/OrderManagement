// Script to generate 100 sample orders with different addresses
const fs = require('fs');
const path = require('path');

// Vietnam addresses (HCMC districts and streets)
const districts = [
  'District 1', 'District 2', 'District 3', 'District 4', 'District 5',
  'District 6', 'District 7', 'District 10', 'Binh Thanh', 'Phu Nhuan',
  'Tan Binh', 'Tan Phu', 'Go Vap', 'Thu Duc', 'Binh Tan'
];

const streets = [
  'Nguyen Hue', 'Le Loi', 'Tran Hung Dao', 'Ly Tu Trong', 'Vo Van Tan',
  'Hai Ba Trung', 'Pasteur', 'Nguyen Thi Minh Khai', 'Dien Bien Phu',
  'Cong Hoa', 'Hoang Van Thu', 'Nguyen Van Cu', 'Le Van Viet', 'Xa Lo Ha Noi',
  'Quang Trung', 'Phan Van Tri', 'Pham Van Dong', 'Vo Thi Sau'
];

const customerNames = [
  'Nguyen Van An', 'Tran Thi Binh', 'Le Van Cuong', 'Pham Thi Dung',
  'Hoang Van Em', 'Vo Thi Giang', 'Dang Van Hai', 'Bui Thi Hoa',
  'Ngo Van Khoa', 'Duong Thi Lan', 'Truong Van Minh', 'Ly Thi Nga',
  'Phan Van Phuc', 'Do Thi Quynh', 'Trinh Van Son', 'Mai Thi Thao'
];

const products = [
  { name: 'Laptop Dell XPS 13', price: 25000000 },
  { name: 'iPhone 15 Pro Max', price: 35000000 },
  { name: 'Samsung Galaxy S24', price: 22000000 },
  { name: 'iPad Air M2', price: 18000000 },
  { name: 'MacBook Air M3', price: 32000000 },
  { name: 'Sony WH-1000XM5', price: 8500000 },
  { name: 'AirPods Pro', price: 6500000 },
  { name: 'Apple Watch Series 9', price: 12000000 },
  { name: 'Samsung Smart TV 55"', price: 15000000 },
  { name: 'Canon EOS R6', price: 42000000 },
  { name: 'Nike Air Jordan', price: 4500000 },
  { name: 'Adidas Ultraboost', price: 3800000 },
  { name: 'Gucci Handbag', price: 28000000 },
  { name: 'Louis Vuitton Wallet', price: 12000000 },
  { name: 'Rolex Submariner', price: 250000000 },
  { name: 'Coffee Maker Delonghi', price: 7500000 }
];

const statuses = ['completed', 'completed', 'completed', 'in_progress', 'pending', 'cancelled'];
const shipperIds = ['shipper-1', 'shipper-2'];

// Generate random coordinates around HCMC
function randomCoord() {
  const baseLat = 10.762622;
  const baseLng = 106.660172;
  const lat = baseLat + (Math.random() - 0.5) * 0.1;
  const lng = baseLng + (Math.random() - 0.5) * 0.1;
  return { lat: parseFloat(lat.toFixed(6)), lng: parseFloat(lng.toFixed(6)) };
}

// Generate random address
function randomAddress() {
  const number = Math.floor(Math.random() * 999) + 1;
  const street = streets[Math.floor(Math.random() * streets.length)];
  const district = districts[Math.floor(Math.random() * districts.length)];
  return `${number} ${street}, ${district}, HCMC`;
}

// Generate random date in last 3 months
function randomDate() {
  const now = Date.now();
  const threeMonthsAgo = now - (90 * 24 * 60 * 60 * 1000);
  const randomTime = threeMonthsAgo + Math.random() * (now - threeMonthsAgo);
  return new Date(randomTime).toISOString();
}

// Generate orders
const orders = [];
for (let i = 1; i <= 100; i++) {
  const product = products[Math.floor(Math.random() * products.length)];
  const quantity = Math.floor(Math.random() * 3) + 1;
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  const createdAt = randomDate();
  const customer = customerNames[Math.floor(Math.random() * customerNames.length)];
  
  const order = {
    id: `order-${i}`,
    orderNumber: `ORD-2026-${String(i).padStart(3, '0')}`,
    customerId: `user-${Math.floor(Math.random() * 10) + 3}`,
    customerName: customer,
    customerPhone: `+8490${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`,
    pickupLocation: {
      address: randomAddress(),
      ...randomCoord()
    },
    deliveryLocation: {
      address: randomAddress(),
      ...randomCoord()
    },
    items: [
      {
        name: product.name,
        quantity: quantity,
        price: product.price
      }
    ],
    totalAmount: product.price * quantity,
    shipperId: status === 'pending' ? null : shipperIds[Math.floor(Math.random() * shipperIds.length)],
    status: status,
    createdAt: createdAt,
    updatedAt: new Date(new Date(createdAt).getTime() + Math.random() * 3600000).toISOString()
  };

  if (status === 'completed') {
    order.completedAt = new Date(new Date(createdAt).getTime() + Math.random() * 7200000).toISOString();
  }

  orders.push(order);
}

// Sort by date (newest first)
orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

// Write to file
const outputPath = path.join(__dirname, 'data', 'orders.json');
fs.writeFileSync(outputPath, JSON.stringify(orders, null, 2));

console.log(`✅ Generated ${orders.length} orders successfully!`);
console.log(`📁 File saved to: ${outputPath}`);
console.log('\n📊 Statistics:');
console.log(`- Completed: ${orders.filter(o => o.status === 'completed').length}`);
console.log(`- In Progress: ${orders.filter(o => o.status === 'in_progress').length}`);
console.log(`- Pending: ${orders.filter(o => o.status === 'pending').length}`);
console.log(`- Cancelled: ${orders.filter(o => o.status === 'cancelled').length}`);
console.log(`\n💰 Total Revenue: ${orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.totalAmount, 0).toLocaleString('vi-VN')} VND`);

