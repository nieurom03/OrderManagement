export const FETCH_USERS_REQUEST = 'FETCH_USERS_REQUEST';
export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';
export const FETCH_USERS_FAILURE = 'FETCH_USERS_FAILURE';

export const CREATE_USER_REQUEST = 'CREATE_USER_REQUEST';
export const CREATE_USER_SUCCESS = 'CREATE_USER_SUCCESS';
export const CREATE_USER_FAILURE = 'CREATE_USER_FAILURE';

export const UPDATE_USER_REQUEST = 'UPDATE_USER_REQUEST';
export const UPDATE_USER_SUCCESS = 'UPDATE_USER_SUCCESS';
export const UPDATE_USER_FAILURE = 'UPDATE_USER_FAILURE';

export const DELETE_USER_REQUEST = 'DELETE_USER_REQUEST';
export const DELETE_USER_SUCCESS = 'DELETE_USER_SUCCESS';
export const DELETE_USER_FAILURE = 'DELETE_USER_FAILURE';

export const fetchUsersAction = () => ({
  type: FETCH_USERS_REQUEST
});

export const fetchUsersSuccessAction = (users) => ({
  type: FETCH_USERS_SUCCESS,
  payload: users
});

export const fetchUsersFailureAction = (error) => ({
  type: FETCH_USERS_FAILURE,
  payload: error
});

export const createUserAction = (userData) => ({
  type: CREATE_USER_REQUEST,
  payload: userData
});

export const createUserSuccessAction = (user) => ({
  type: CREATE_USER_SUCCESS,
  payload: user
});

export const createUserFailureAction = (error) => ({
  type: CREATE_USER_FAILURE,
  payload: error
});

export const updateUserAction = (id, userData) => ({
  type: UPDATE_USER_REQUEST,
  payload: { id, userData }
});

export const updateUserSuccessAction = (user) => ({
  type: UPDATE_USER_SUCCESS,
  payload: user
});

export const updateUserFailureAction = (error) => ({
  type: UPDATE_USER_FAILURE,
  payload: error
});

export const deleteUserAction = (id) => ({
  type: DELETE_USER_REQUEST,
  payload: id
});

export const deleteUserSuccessAction = (id) => ({
  type: DELETE_USER_SUCCESS,
  payload: id
});

export const deleteUserFailureAction = (error) => ({
  type: DELETE_USER_FAILURE,
  payload: error
});

