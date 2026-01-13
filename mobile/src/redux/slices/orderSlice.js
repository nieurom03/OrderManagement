import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,
  meta: {
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  },
  filter: 'all', // all, assigned, in_progress, completed
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    // Get Orders
    getOrdersRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    getOrdersSuccess: (state, action) => {
      state.loading = false;
      state.orders = action.payload.data;
      state.meta = action.payload.meta;
    },
    getOrdersFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Get Order Detail
    getOrderDetailRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    getOrderDetailSuccess: (state, action) => {
      state.loading = false;
      state.currentOrder = action.payload;
    },
    getOrderDetailFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Accept Order
    acceptOrderRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    acceptOrderSuccess: (state, action) => {
      state.loading = false;
      const index = state.orders.findIndex(o => o.id === action.payload.id);
      if (index !== -1) {
        state.orders[index] = action.payload;
      }
      if (state.currentOrder?.id === action.payload.id) {
        state.currentOrder = action.payload;
      }
    },
    acceptOrderFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Complete Order
    completeOrderRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    completeOrderSuccess: (state, action) => {
      state.loading = false;
      const index = state.orders.findIndex(o => o.id === action.payload.id);
      if (index !== -1) {
        state.orders[index] = action.payload;
      }
      if (state.currentOrder?.id === action.payload.id) {
        state.currentOrder = action.payload;
      }
    },
    completeOrderFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Set Filter
    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    // Clear Current Order
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },

    // Clear Error
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  getOrdersRequest,
  getOrdersSuccess,
  getOrdersFailure,
  getOrderDetailRequest,
  getOrderDetailSuccess,
  getOrderDetailFailure,
  acceptOrderRequest,
  acceptOrderSuccess,
  acceptOrderFailure,
  completeOrderRequest,
  completeOrderSuccess,
  completeOrderFailure,
  setFilter,
  clearCurrentOrder,
  clearError,
} = orderSlice.actions;

export default orderSlice.reducer;

