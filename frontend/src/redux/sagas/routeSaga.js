import { call, put, takeLatest } from 'redux-saga/effects';
import {
  FETCH_ROUTES_REQUEST,
  fetchRoutesSuccessAction,
  fetchRoutesFailureAction,
  CREATE_ROUTE_REQUEST,
  createRouteSuccessAction,
  createRouteFailureAction,
  ADD_WAYPOINT_REQUEST,
  addWaypointSuccessAction,
  addWaypointFailureAction,
  COMPLETE_ROUTE_REQUEST,
  completeRouteSuccessAction,
  completeRouteFailureAction
} from '../actions/routeActions';
import { routesAPI } from '../../services/api';

function* fetchRoutesSaga(action) {
  try {
    const response = yield call(routesAPI.getAll, action.payload);
    yield put(fetchRoutesSuccessAction(response.data));
  } catch (error) {
    yield put(fetchRoutesFailureAction(error.response?.data?.error || 'Failed to fetch routes'));
  }
}

function* createRouteSaga(action) {
  try {
    const response = yield call(routesAPI.create, action.payload);
    yield put(createRouteSuccessAction(response.data));
  } catch (error) {
    yield put(createRouteFailureAction(error.response?.data?.error || 'Failed to create route'));
  }
}

function* addWaypointSaga(action) {
  try {
    const { routeId, waypoint } = action.payload;
    const response = yield call(routesAPI.addWaypoint, routeId, waypoint);
    yield put(addWaypointSuccessAction(response.data));
  } catch (error) {
    yield put(addWaypointFailureAction(error.response?.data?.error || 'Failed to add waypoint'));
  }
}

function* completeRouteSaga(action) {
  try {
    const { routeId, data } = action.payload;
    const response = yield call(routesAPI.complete, routeId, data);
    yield put(completeRouteSuccessAction(response.data));
  } catch (error) {
    yield put(completeRouteFailureAction(error.response?.data?.error || 'Failed to complete route'));
  }
}

export default function* routeSagaWatcher() {
  yield takeLatest(FETCH_ROUTES_REQUEST, fetchRoutesSaga);
  yield takeLatest(CREATE_ROUTE_REQUEST, createRouteSaga);
  yield takeLatest(ADD_WAYPOINT_REQUEST, addWaypointSaga);
  yield takeLatest(COMPLETE_ROUTE_REQUEST, completeRouteSaga);
}

