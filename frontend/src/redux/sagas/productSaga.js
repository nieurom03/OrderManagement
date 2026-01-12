import { call, put, takeLatest } from 'redux-saga/effects';
import api from '../../services/api';
import {
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCT_REQUEST,
  CREATE_PRODUCT_REQUEST,
  UPDATE_PRODUCT_REQUEST,
  DELETE_PRODUCT_REQUEST,
  UPDATE_STOCK_REQUEST,
  fetchProductsSuccess,
  fetchProductsFailure,
  fetchProductSuccess,
  fetchProductFailure,
  createProductSuccess,
  createProductFailure,
  updateProductSuccess,
  updateProductFailure,
  deleteProductSuccess,
  deleteProductFailure,
  updateStockSuccess,
  updateStockFailure,
  fetchProductsRequest,
} from '../actions/productActions';

function* fetchProductsSaga(action) {
  try {
    const params = action.payload || {};
    const response = yield call(api.get, '/products', { params });
    yield put(fetchProductsSuccess(response.data));
  } catch (error) {
    yield put(fetchProductsFailure(error.response?.data?.error || 'Failed to fetch products'));
  }
}

function* fetchProductSaga(action) {
  try {
    const response = yield call(api.get, `/products/${action.payload}`);
    yield put(fetchProductSuccess(response.data));
  } catch (error) {
    yield put(fetchProductFailure(error.response?.data?.error || 'Failed to fetch product'));
  }
}

function* createProductSaga(action) {
  try {
    const response = yield call(api.post, '/products', action.payload);
    yield put(createProductSuccess(response.data));
  } catch (error) {
    yield put(createProductFailure(error.response?.data?.error || 'Failed to create product'));
  }
}

function* updateProductSaga(action) {
  try {
    const { id, product } = action.payload;
    const response = yield call(api.put, `/products/${id}`, product);
    yield put(updateProductSuccess(response.data));
  } catch (error) {
    yield put(updateProductFailure(error.response?.data?.error || 'Failed to update product'));
  }
}

function* deleteProductSaga(action) {
  try {
    yield call(api.delete, `/products/${action.payload}`);
    yield put(deleteProductSuccess(action.payload));
  } catch (error) {
    yield put(deleteProductFailure(error.response?.data?.error || 'Failed to delete product'));
  }
}

function* updateStockSaga(action) {
  try {
    const { id, quantity, type } = action.payload;
    const response = yield call(api.put, `/products/${id}/stock`, { quantity, type });
    yield put(updateStockSuccess(response.data));
    // Refresh products list
    yield put(fetchProductsRequest());
  } catch (error) {
    yield put(updateStockFailure(error.response?.data?.error || 'Failed to update stock'));
  }
}

export default function* productSaga() {
  yield takeLatest(FETCH_PRODUCTS_REQUEST, fetchProductsSaga);
  yield takeLatest(FETCH_PRODUCT_REQUEST, fetchProductSaga);
  yield takeLatest(CREATE_PRODUCT_REQUEST, createProductSaga);
  yield takeLatest(UPDATE_PRODUCT_REQUEST, updateProductSaga);
  yield takeLatest(DELETE_PRODUCT_REQUEST, deleteProductSaga);
  yield takeLatest(UPDATE_STOCK_REQUEST, updateStockSaga);
}

