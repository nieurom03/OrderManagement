export const FETCH_MENU_REQUEST = 'FETCH_MENU_REQUEST';
export const FETCH_MENU_SUCCESS = 'FETCH_MENU_SUCCESS';
export const FETCH_MENU_FAILURE = 'FETCH_MENU_FAILURE';

export const fetchMenuAction = () => ({
  type: FETCH_MENU_REQUEST
});

export const fetchMenuSuccessAction = (menu) => ({
  type: FETCH_MENU_SUCCESS,
  payload: menu
});

export const fetchMenuFailureAction = (error) => ({
  type: FETCH_MENU_FAILURE,
  payload: error
});

