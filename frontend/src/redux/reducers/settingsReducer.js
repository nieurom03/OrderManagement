import {
  SET_THEME,
  SET_LANGUAGE,
  TOGGLE_SIDEBAR
} from '../actions/settingsActions';

const initialState = {
  theme: localStorage.getItem('theme') || 'light',
  language: localStorage.getItem('language') || 'en',
  sidebarCollapsed: false
};

const settingsReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_THEME:
      localStorage.setItem('theme', action.payload);
      return {
        ...state,
        theme: action.payload
      };
    case SET_LANGUAGE:
      localStorage.setItem('language', action.payload);
      return {
        ...state,
        language: action.payload
      };
    case TOGGLE_SIDEBAR:
      return {
        ...state,
        sidebarCollapsed: !state.sidebarCollapsed
      };
    default:
      return state;
  }
};

export default settingsReducer;

