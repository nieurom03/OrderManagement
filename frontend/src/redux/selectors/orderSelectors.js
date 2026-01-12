export const selectOrders = (state) => state.orders.list;
export const selectOrdersLoading = (state) => state.orders.loading;
export const selectOrdersError = (state) => state.orders.error;
export const selectOrderById = (state, orderId) => 
  state.orders.list.find(order => order.id === orderId);
export const selectOrdersByStatus = (state, status) => 
  state.orders.list.filter(order => order.status === status);
export const selectOrdersByShipper = (state, shipperId) => 
  state.orders.list.filter(order => order.shipperId === shipperId);

