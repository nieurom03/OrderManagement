export const selectRoutes = (state) => state.routes.list;
export const selectRoutesLoading = (state) => state.routes.loading;
export const selectRoutesError = (state) => state.routes.error;
export const selectRouteById = (state, routeId) => 
  state.routes.list.find(route => route.id === routeId);
export const selectRoutesByShipper = (state, shipperId) => 
  state.routes.list.filter(route => route.shipperId === shipperId);
export const selectActiveRoutes = (state) => 
  state.routes.list.filter(route => route.status === 'in_progress');

