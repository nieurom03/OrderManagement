import { call, put, takeLatest } from 'redux-saga/effects';
import {
  LOGIN_REQUEST,
  loginSuccessAction,
  loginFailureAction,
  REGISTER_REQUEST,
  registerSuccessAction,
  registerFailureAction,
  CHECK_AUTH
} from '../actions/authActions';
import { authAPI } from '../../services/api';

function* loginSaga(action) {
  try {
    const response = yield call(authAPI.login, action.payload);
    yield put(loginSuccessAction(response.data));
  } catch (error) {
    yield put(loginFailureAction(error.response?.data?.error || 'Login failed'));
  }
}

function* registerSaga(action) {
  try {
    const response = yield call(authAPI.register, action.payload);
    yield put(registerSuccessAction(response.data));
  } catch (error) {
    yield put(registerFailureAction(error.response?.data?.error || 'Registration failed'));
  }
}

function* checkAuthSaga() {
  try {
    const token = localStorage.getItem('token');
    if (token) {
      const response = yield call(authAPI.getProfile);
      yield put(loginSuccessAction({ token, user: response.data }));
    }
  } catch (error) {
    localStorage.removeItem('token');
  }
}

export default function* authSagaWatcher() {
  yield takeLatest(LOGIN_REQUEST, loginSaga);
  yield takeLatest(REGISTER_REQUEST, registerSaga);
  yield takeLatest(CHECK_AUTH, checkAuthSaga);
}

