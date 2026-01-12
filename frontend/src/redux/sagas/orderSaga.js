import { call, put, takeLatest } from 'redux-saga/effects';
import {
  FETCH_ORDERS_REQUEST,
  fetchOrdersSuccessAction,
  fetchOrdersFailureAction,
  CREATE_ORDER_REQUEST,
  createOrderSuccessAction,
  createOrderFailureAction,
  UPDATE_ORDER_REQUEST,
  updateOrderSuccessAction,
  updateOrderFailureAction,
  DELETE_ORDER_REQUEST,
  deleteOrderSuccessAction,
  deleteOrderFailureAction,
  ASSIGN_SHIPPER_REQUEST,
  assignShipperSuccessAction,
  assignShipperFailureAction
} from '../actions/orderActions';
import { ordersAPI } from '../../services/api';

function* fetchOrdersSaga(action) {
  try {
    const response = yield call(ordersAPI.getAll, action.payload);
    yield put(fetchOrdersSuccessAction(response.data));
  } catch (error) {
    yield put(fetchOrdersFailureAction(error.response?.data?.error || 'Failed to fetch orders'));
  }
}

function* createOrderSaga(action) {
  try {
    const response = yield call(ordersAPI.create, action.payload);
    yield put(createOrderSuccessAction(response.data));
  } catch (error) {
    yield put(createOrderFailureAction(error.response?.data?.error || 'Failed to create order'));
  }
}

function* updateOrderSaga(action) {
  try {
    const { id, orderData } = action.payload;
    const response = yield call(ordersAPI.update, id, orderData);
    yield put(updateOrderSuccessAction(response.data));
  } catch (error) {
    yield put(updateOrderFailureAction(error.response?.data?.error || 'Failed to update order'));
  }
}

function* deleteOrderSaga(action) {
  try {
    yield call(ordersAPI.delete, action.payload);
    yield put(deleteOrderSuccessAction(action.payload));
  } catch (error) {
    yield put(deleteOrderFailureAction(error.response?.data?.error || 'Failed to delete order'));
  }
}

function* assignShipperSaga(action) {
  try {
    const { orderId, shipperId } = action.payload;
    const response = yield call(ordersAPI.assignShipper, orderId, shipperId);
    yield put(assignShipperSuccessAction(response.data));
  } catch (error) {
    yield put(assignShipperFailureAction(error.response?.data?.error || 'Failed to assign shipper'));
  }
}

export default function* orderSagaWatcher() {
  yield takeLatest(FETCH_ORDERS_REQUEST, fetchOrdersSaga);
  yield takeLatest(CREATE_ORDER_REQUEST, createOrderSaga);
  yield takeLatest(UPDATE_ORDER_REQUEST, updateOrderSaga);
  yield takeLatest(DELETE_ORDER_REQUEST, deleteOrderSaga);
  yield takeLatest(ASSIGN_SHIPPER_REQUEST, assignShipperSaga);
}

