export const SET_THEME = 'SET_THEME';
export const SET_LANGUAGE = 'SET_LANGUAGE';
export const TOGGLE_SIDEBAR = 'TOGGLE_SIDEBAR';

export const setThemeAction = (theme) => ({
  type: SET_THEME,
  payload: theme
});

export const setLanguageAction = (language) => ({
  type: SET_LANGUAGE,
  payload: language
});

export const toggleSidebarAction = () => ({
  type: TOGGLE_SIDEBAR
});

