import {
  FETCH_ORDERS_REQUEST,
  FETCH_ORDERS_SUCCESS,
  FETCH_ORDERS_FAILURE,
  CREATE_ORDER_SUCCESS,
  UPDATE_ORDER_SUCCESS,
  DELETE_ORDER_SUCCESS,
  ASSIGN_SHIPPER_SUCCESS
} from '../actions/orderActions';

const initialState = {
  list: [],
  loading: false,
  error: null
};

const orderReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_ORDERS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case FETCH_ORDERS_SUCCESS:
      return {
        ...state,
        list: action.payload,
        loading: false,
        error: null
      };
    case FETCH_ORDERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case CREATE_ORDER_SUCCESS:
      return {
        ...state,
        list: [...state.list, action.payload]
      };
    case UPDATE_ORDER_SUCCESS:
    case ASSIGN_SHIPPER_SUCCESS:
      return {
        ...state,
        list: state.list.map(order =>
          order.id === action.payload.id ? action.payload : order
        )
      };
    case DELETE_ORDER_SUCCESS:
      return {
        ...state,
        list: state.list.filter(order => order.id !== action.payload)
      };
    default:
      return state;
  }
};

export default orderReducer;

