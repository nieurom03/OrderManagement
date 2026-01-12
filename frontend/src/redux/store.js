import { createStore, applyMiddleware, combineReducers } from 'redux';
import createSagaMiddleware from 'redux-saga';
import authReducer from './reducers/authReducer';
import userReducer from './reducers/userReducer';
import shipperReducer from './reducers/shipperReducer';
import orderReducer from './reducers/orderReducer';
import routeReducer from './reducers/routeReducer';
import menuReducer from './reducers/menuReducer';
import settingsReducer from './reducers/settingsReducer';
import chatReducer from './reducers/chatReducer';
import productReducer from './reducers/productReducer';
import rootSaga from './sagas';

const rootReducer = combineReducers({
  auth: authReducer,
  users: userReducer,
  shippers: shipperReducer,
  orders: orderReducer,
  routes: routeReducer,
  menu: menuReducer,
  settings: settingsReducer,
  chat: chatReducer,
  products: productReducer
});

const sagaMiddleware = createSagaMiddleware();

const store = createStore(
  rootReducer,
  applyMiddleware(sagaMiddleware)
);

sagaMiddleware.run(rootSaga);

export default store;

