export const selectShippers = (state) => state.shippers.list;
export const selectShippersLoading = (state) => state.shippers.loading;
export const selectShippersError = (state) => state.shippers.error;
export const selectShipperById = (state, shipperId) => 
  state.shippers.list.find(shipper => shipper.id === shipperId);
export const selectActiveShippers = (state) => 
  state.shippers.list.filter(shipper => shipper.status === 'active');

