import { all } from 'redux-saga/effects';
import authSaga from './authSaga';
import orderSaga from './orderSaga';

export default function* rootSaga() {
  yield all([
    authSaga(),
    orderSaga(),
  ]);
}

