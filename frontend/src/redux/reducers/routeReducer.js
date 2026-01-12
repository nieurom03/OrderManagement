import {
  FETCH_ROUTES_REQUEST,
  FETCH_ROUTES_SUCCESS,
  FETCH_ROUTES_FAILURE,
  CREATE_ROUTE_SUCCESS,
  ADD_WAYPOINT_SUCCESS,
  COMPLETE_ROUTE_SUCCESS
} from '../actions/routeActions';

const initialState = {
  list: [],
  loading: false,
  error: null
};

const routeReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_ROUTES_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case FETCH_ROUTES_SUCCESS:
      return {
        ...state,
        list: action.payload,
        loading: false,
        error: null
      };
    case FETCH_ROUTES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case CREATE_ROUTE_SUCCESS:
      return {
        ...state,
        list: [...state.list, action.payload]
      };
    case ADD_WAYPOINT_SUCCESS:
    case COMPLETE_ROUTE_SUCCESS:
      return {
        ...state,
        list: state.list.map(route =>
          route.id === action.payload.id ? action.payload : route
        )
      };
    default:
      return state;
  }
};

export default routeReducer;

