import { call, put, takeLatest } from 'redux-saga/effects';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authAPI } from '../../services/api';
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  logout,
  loadToken,
  loadTokenSuccess,
  loadTokenFailure,
  getProfileRequest,
  getProfileSuccess,
  getProfileFailure,
  updateProfileRequest,
  updateProfileSuccess,
  updateProfileFailure,
} from '../slices/authSlice';

// Login Saga
function* loginSaga(action) {
  try {
    const response = yield call(authAPI.login, action.payload);
    const { token, user } = response.data.data;

    // Save to AsyncStorage
    yield call(AsyncStorage.setItem, 'authToken', token);
    yield call(AsyncStorage.setItem, 'user', JSON.stringify(user));

    yield put(loginSuccess({ token, user }));
  } catch (error) {
    const errorMessage = error.response?.data?.error || 'Login failed';
    yield put(loginFailure(errorMessage));
  }
}

// Logout Saga
function* logoutSaga() {
  try {
    yield call(AsyncStorage.multiRemove, ['authToken', 'user']);
  } catch (error) {
    console.error('Logout error:', error);
  }
}

// Load Token Saga (on app start)
function* loadTokenSaga() {
  try {
    const token = yield call(AsyncStorage.getItem, 'authToken');
    const userStr = yield call(AsyncStorage.getItem, 'user');

    if (token && userStr) {
      const user = JSON.parse(userStr);
      yield put(loadTokenSuccess({ token, user }));
    } else {
      yield put(loadTokenFailure());
    }
  } catch (error) {
    yield put(loadTokenFailure());
  }
}

// Get Profile Saga
function* getProfileSaga() {
  try {
    const response = yield call(authAPI.getProfile);
    yield put(getProfileSuccess(response.data.data));
  } catch (error) {
    const errorMessage = error.response?.data?.error || 'Failed to get profile';
    yield put(getProfileFailure(errorMessage));
  }
}

// Update Profile Saga
function* updateProfileSaga(action) {
  try {
    const response = yield call(authAPI.updateProfile, action.payload);
    const user = response.data.data;

    // Update AsyncStorage
    yield call(AsyncStorage.setItem, 'user', JSON.stringify(user));

    yield put(updateProfileSuccess(user));
  } catch (error) {
    const errorMessage = error.response?.data?.error || 'Failed to update profile';
    yield put(updateProfileFailure(errorMessage));
  }
}

export default function* authSaga() {
  yield takeLatest(loginRequest.type, loginSaga);
  yield takeLatest(logout.type, logoutSaga);
  yield takeLatest(loadToken.type, loadTokenSaga);
  yield takeLatest(getProfileRequest.type, getProfileSaga);
  yield takeLatest(updateProfileRequest.type, updateProfileSaga);
}

