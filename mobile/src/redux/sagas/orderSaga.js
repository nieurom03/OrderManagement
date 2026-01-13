import { call, put, takeLatest, select } from 'redux-saga/effects';
import { ordersAPI } from '../../services/api';
import {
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
} from '../slices/orderSlice';

// Get Orders Saga
function* getOrdersSaga(action) {
  try {
    const filter = action.payload?.status;
    const params = filter && filter !== 'all' ? { status: filter } : {};
    
    const response = yield call(ordersAPI.getOrders, params);
    yield put(getOrdersSuccess(response.data));
  } catch (error) {
    const errorMessage = error.response?.data?.error || 'Failed to get orders';
    yield put(getOrdersFailure(errorMessage));
  }
}

// Get Order Detail Saga
function* getOrderDetailSaga(action) {
  try {
    const response = yield call(ordersAPI.getOrderDetail, action.payload);
    yield put(getOrderDetailSuccess(response.data.data));
  } catch (error) {
    const errorMessage = error.response?.data?.error || 'Failed to get order detail';
    yield put(getOrderDetailFailure(errorMessage));
  }
}

// Accept Order Saga
function* acceptOrderSaga(action) {
  try {
    const response = yield call(ordersAPI.acceptOrder, action.payload);
    yield put(acceptOrderSuccess(response.data.data));
    
    // Refresh orders list
    yield put(getOrdersRequest({}));
  } catch (error) {
    const errorMessage = error.response?.data?.error || 'Failed to accept order';
    yield put(acceptOrderFailure(errorMessage));
  }
}

// Complete Order Saga
function* completeOrderSaga(action) {
  try {
    const { orderId, data } = action.payload;
    const response = yield call(ordersAPI.completeOrder, orderId, data);
    yield put(completeOrderSuccess(response.data.data));
    
    // Refresh orders list
    yield put(getOrdersRequest({}));
  } catch (error) {
    const errorMessage = error.response?.data?.error || 'Failed to complete order';
    yield put(completeOrderFailure(errorMessage));
  }
}

export default function* orderSaga() {
  yield takeLatest(getOrdersRequest.type, getOrdersSaga);
  yield takeLatest(getOrderDetailRequest.type, getOrderDetailSaga);
  yield takeLatest(acceptOrderRequest.type, acceptOrderSaga);
  yield takeLatest(completeOrderRequest.type, completeOrderSaga);
}

