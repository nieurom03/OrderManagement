import { call, put, takeLatest } from 'redux-saga/effects';
import {
  FETCH_SHIPPERS_REQUEST,
  fetchShippersSuccessAction,
  fetchShippersFailureAction,
  CREATE_SHIPPER_REQUEST,
  createShipperSuccessAction,
  createShipperFailureAction,
  UPDATE_SHIPPER_REQUEST,
  updateShipperSuccessAction,
  updateShipperFailureAction,
  DELETE_SHIPPER_REQUEST,
  deleteShipperSuccessAction,
  deleteShipperFailureAction,
  UPDATE_SHIPPER_LOCATION_REQUEST,
  updateShipperLocationSuccessAction,
  updateShipperLocationFailureAction
} from '../actions/shipperActions';
import { shippersAPI } from '../../services/api';

function* fetchShippersSaga() {
  try {
    const response = yield call(shippersAPI.getAll);
    yield put(fetchShippersSuccessAction(response.data));
  } catch (error) {
    yield put(fetchShippersFailureAction(error.response?.data?.error || 'Failed to fetch shippers'));
  }
}

function* createShipperSaga(action) {
  try {
    const response = yield call(shippersAPI.create, action.payload);
    yield put(createShipperSuccessAction(response.data));
  } catch (error) {
    yield put(createShipperFailureAction(error.response?.data?.error || 'Failed to create shipper'));
  }
}

function* updateShipperSaga(action) {
  try {
    const { id, shipperData } = action.payload;
    const response = yield call(shippersAPI.update, id, shipperData);
    yield put(updateShipperSuccessAction(response.data));
  } catch (error) {
    yield put(updateShipperFailureAction(error.response?.data?.error || 'Failed to update shipper'));
  }
}

function* deleteShipperSaga(action) {
  try {
    yield call(shippersAPI.delete, action.payload);
    yield put(deleteShipperSuccessAction(action.payload));
  } catch (error) {
    yield put(deleteShipperFailureAction(error.response?.data?.error || 'Failed to delete shipper'));
  }
}

function* updateShipperLocationSaga(action) {
  try {
    const { id, location } = action.payload;
    const response = yield call(shippersAPI.updateLocation, id, location);
    yield put(updateShipperLocationSuccessAction(response.data));
  } catch (error) {
    yield put(updateShipperLocationFailureAction(error.response?.data?.error || 'Failed to update location'));
  }
}

export default function* shipperSagaWatcher() {
  yield takeLatest(FETCH_SHIPPERS_REQUEST, fetchShippersSaga);
  yield takeLatest(CREATE_SHIPPER_REQUEST, createShipperSaga);
  yield takeLatest(UPDATE_SHIPPER_REQUEST, updateShipperSaga);
  yield takeLatest(DELETE_SHIPPER_REQUEST, deleteShipperSaga);
  yield takeLatest(UPDATE_SHIPPER_LOCATION_REQUEST, updateShipperLocationSaga);
}

