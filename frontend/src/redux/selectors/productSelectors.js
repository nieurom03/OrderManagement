export const selectProducts = (state) => state.products.products;
export const selectCurrentProduct = (state) => state.products.currentProduct;
export const selectProductsLoading = (state) => state.products.loading;
export const selectProductsError = (state) => state.products.error;

// Select products by status
export const selectProductsByStatus = (status) => (state) =>
  state.products.products.filter((product) => product.status === status);

// Select low stock products
export const selectLowStockProducts = (state) =>
  state.products.products.filter(
    (product) => product.status === 'low_stock' || product.status === 'out_of_stock'
  );

// Select products by category
export const selectProductsByCategory = (category) => (state) =>
  state.products.products.filter((product) => product.category === category);

