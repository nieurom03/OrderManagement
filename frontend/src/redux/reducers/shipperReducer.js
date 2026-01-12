import {
  FETCH_SHIPPERS_REQUEST,
  FETCH_SHIPPERS_SUCCESS,
  FETCH_SHIPPERS_FAILURE,
  CREATE_SHIPPER_SUCCESS,
  UPDATE_SHIPPER_SUCCESS,
  DELETE_SHIPPER_SUCCESS,
  UPDATE_SHIPPER_LOCATION_SUCCESS
} from '../actions/shipperActions';

const initialState = {
  list: [],
  loading: false,
  error: null
};

const shipperReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_SHIPPERS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case FETCH_SHIPPERS_SUCCESS:
      return {
        ...state,
        list: action.payload,
        loading: false,
        error: null
      };
    case FETCH_SHIPPERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case CREATE_SHIPPER_SUCCESS:
      return {
        ...state,
        list: [...state.list, action.payload]
      };
    case UPDATE_SHIPPER_SUCCESS:
    case UPDATE_SHIPPER_LOCATION_SUCCESS:
      return {
        ...state,
        list: state.list.map(shipper =>
          shipper.id === action.payload.id ? action.payload : shipper
        )
      };
    case DELETE_SHIPPER_SUCCESS:
      return {
        ...state,
        list: state.list.filter(shipper => shipper.id !== action.payload)
      };
    default:
      return state;
  }
};

export default shipperReducer;

