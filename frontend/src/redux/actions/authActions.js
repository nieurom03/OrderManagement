export const LOGIN_REQUEST = 'LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';
export const LOGOUT = 'LOGOUT';
export const CHECK_AUTH = 'CHECK_AUTH';
export const REGISTER_REQUEST = 'REGISTER_REQUEST';
export const REGISTER_SUCCESS = 'REGISTER_SUCCESS';
export const REGISTER_FAILURE = 'REGISTER_FAILURE';

export const loginAction = (credentials) => ({
  type: LOGIN_REQUEST,
  payload: credentials
});

export const loginSuccessAction = (data) => ({
  type: LOGIN_SUCCESS,
  payload: data
});

export const loginFailureAction = (error) => ({
  type: LOGIN_FAILURE,
  payload: error
});

export const logoutAction = () => ({
  type: LOGOUT
});

export const checkAuthAction = () => ({
  type: CHECK_AUTH
});

export const registerAction = (userData) => ({
  type: REGISTER_REQUEST,
  payload: userData
});

export const registerSuccessAction = (data) => ({
  type: REGISTER_SUCCESS,
  payload: data
});

export const registerFailureAction = (error) => ({
  type: REGISTER_FAILURE,
  payload: error
});

