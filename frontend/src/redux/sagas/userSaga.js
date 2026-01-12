import { call, put, takeLatest } from 'redux-saga/effects';
import {
  FETCH_USERS_REQUEST,
  fetchUsersSuccessAction,
  fetchUsersFailureAction,
  CREATE_USER_REQUEST,
  createUserSuccessAction,
  createUserFailureAction,
  UPDATE_USER_REQUEST,
  updateUserSuccessAction,
  updateUserFailureAction,
  DELETE_USER_REQUEST,
  deleteUserSuccessAction,
  deleteUserFailureAction
} from '../actions/userActions';
import { usersAPI } from '../../services/api';

function* fetchUsersSaga() {
  try {
    const response = yield call(usersAPI.getAll);
    yield put(fetchUsersSuccessAction(response.data));
  } catch (error) {
    yield put(fetchUsersFailureAction(error.response?.data?.error || 'Failed to fetch users'));
  }
}

function* createUserSaga(action) {
  try {
    const response = yield call(usersAPI.create, action.payload);
    yield put(createUserSuccessAction(response.data));
  } catch (error) {
    yield put(createUserFailureAction(error.response?.data?.error || 'Failed to create user'));
  }
}

function* updateUserSaga(action) {
  try {
    const { id, userData } = action.payload;
    const response = yield call(usersAPI.update, id, userData);
    yield put(updateUserSuccessAction(response.data));
  } catch (error) {
    yield put(updateUserFailureAction(error.response?.data?.error || 'Failed to update user'));
  }
}

function* deleteUserSaga(action) {
  try {
    yield call(usersAPI.delete, action.payload);
    yield put(deleteUserSuccessAction(action.payload));
  } catch (error) {
    yield put(deleteUserFailureAction(error.response?.data?.error || 'Failed to delete user'));
  }
}

export default function* userSagaWatcher() {
  yield takeLatest(FETCH_USERS_REQUEST, fetchUsersSaga);
  yield takeLatest(CREATE_USER_REQUEST, createUserSaga);
  yield takeLatest(UPDATE_USER_REQUEST, updateUserSaga);
  yield takeLatest(DELETE_USER_REQUEST, deleteUserSaga);
}

