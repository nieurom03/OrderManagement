import { all } from 'redux-saga/effects';
import authSaga from './authSaga';
import userSaga from './userSaga';
import shipperSaga from './shipperSaga';
import orderSaga from './orderSaga';
import routeSaga from './routeSaga';
import menuSaga from './menuSaga';
import chatSaga from './chatSaga';
import productSaga from './productSaga';

export default function* rootSaga() {
  yield all([
    authSaga(),
    userSaga(),
    shipperSaga(),
    orderSaga(),
    routeSaga(),
    menuSaga(),
    chatSaga(),
    productSaga()
  ]);
}

