import { call, put, takeLatest } from 'redux-saga/effects';
import {
  FETCH_MENU_REQUEST,
  fetchMenuSuccessAction,
  fetchMenuFailureAction
} from '../actions/menuActions';
import { menuAPI } from '../../services/api';

function* fetchMenuSaga() {
  try {
    const response = yield call(menuAPI.get);
    yield put(fetchMenuSuccessAction(response.data));
  } catch (error) {
    yield put(fetchMenuFailureAction(error.response?.data?.error || 'Failed to fetch menu'));
  }
}

export default function* menuSagaWatcher() {
  yield takeLatest(FETCH_MENU_REQUEST, fetchMenuSaga);
}

