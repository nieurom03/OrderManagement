export const FETCH_ROUTES_REQUEST = 'FETCH_ROUTES_REQUEST';
export const FETCH_ROUTES_SUCCESS = 'FETCH_ROUTES_SUCCESS';
export const FETCH_ROUTES_FAILURE = 'FETCH_ROUTES_FAILURE';

export const CREATE_ROUTE_REQUEST = 'CREATE_ROUTE_REQUEST';
export const CREATE_ROUTE_SUCCESS = 'CREATE_ROUTE_SUCCESS';
export const CREATE_ROUTE_FAILURE = 'CREATE_ROUTE_FAILURE';

export const ADD_WAYPOINT_REQUEST = 'ADD_WAYPOINT_REQUEST';
export const ADD_WAYPOINT_SUCCESS = 'ADD_WAYPOINT_SUCCESS';
export const ADD_WAYPOINT_FAILURE = 'ADD_WAYPOINT_FAILURE';

export const COMPLETE_ROUTE_REQUEST = 'COMPLETE_ROUTE_REQUEST';
export const COMPLETE_ROUTE_SUCCESS = 'COMPLETE_ROUTE_SUCCESS';
export const COMPLETE_ROUTE_FAILURE = 'COMPLETE_ROUTE_FAILURE';

export const fetchRoutesAction = (filters) => ({
  type: FETCH_ROUTES_REQUEST,
  payload: filters
});

export const fetchRoutesSuccessAction = (routes) => ({
  type: FETCH_ROUTES_SUCCESS,
  payload: routes
});

export const fetchRoutesFailureAction = (error) => ({
  type: FETCH_ROUTES_FAILURE,
  payload: error
});

export const createRouteAction = (routeData) => ({
  type: CREATE_ROUTE_REQUEST,
  payload: routeData
});

export const createRouteSuccessAction = (route) => ({
  type: CREATE_ROUTE_SUCCESS,
  payload: route
});

export const createRouteFailureAction = (error) => ({
  type: CREATE_ROUTE_FAILURE,
  payload: error
});

export const addWaypointAction = (routeId, waypoint) => ({
  type: ADD_WAYPOINT_REQUEST,
  payload: { routeId, waypoint }
});

export const addWaypointSuccessAction = (route) => ({
  type: ADD_WAYPOINT_SUCCESS,
  payload: route
});

export const addWaypointFailureAction = (error) => ({
  type: ADD_WAYPOINT_FAILURE,
  payload: error
});

export const completeRouteAction = (routeId, data) => ({
  type: COMPLETE_ROUTE_REQUEST,
  payload: { routeId, data }
});

export const completeRouteSuccessAction = (route) => ({
  type: COMPLETE_ROUTE_SUCCESS,
  payload: route
});

export const completeRouteFailureAction = (error) => ({
  type: COMPLETE_ROUTE_FAILURE,
  payload: error
});

