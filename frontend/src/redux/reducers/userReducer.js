import {
  FETCH_USERS_REQUEST,
  FETCH_USERS_SUCCESS,
  FETCH_USERS_FAILURE,
  CREATE_USER_SUCCESS,
  UPDATE_USER_SUCCESS,
  DELETE_USER_SUCCESS
} from '../actions/userActions';

const initialState = {
  list: [],
  loading: false,
  error: null
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_USERS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case FETCH_USERS_SUCCESS:
      return {
        ...state,
        list: action.payload,
        loading: false,
        error: null
      };
    case FETCH_USERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case CREATE_USER_SUCCESS:
      return {
        ...state,
        list: [...state.list, action.payload]
      };
    case UPDATE_USER_SUCCESS:
      return {
        ...state,
        list: state.list.map(user =>
          user.id === action.payload.id ? action.payload : user
        )
      };
    case DELETE_USER_SUCCESS:
      return {
        ...state,
        list: state.list.filter(user => user.id !== action.payload)
      };
    default:
      return state;
  }
};

export default userReducer;

