import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { setThemeAction, setLanguageAction } from '../../redux/actions/settingsActions';
import { selectTheme, selectLanguage } from '../../redux/selectors/settingsSelectors';
import { selectUser } from '../../redux/selectors/authSelectors';
import './Settings.css';

const Settings = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);
  const language = useSelector(selectLanguage);
  const user = useSelector(selectUser);

  const handleThemeChange = (newTheme) => {
    dispatch(setThemeAction(newTheme));
  };

  const handleLanguageChange = (newLanguage) => {
    dispatch(setLanguageAction(newLanguage));
    i18n.changeLanguage(newLanguage);
  };

  return (
    <div className="settings-page">
      <h1 className="page-title">{t('settings.title')}</h1>

      <div className="settings-content">
        <div className="settings-section card">
          <h2 className="settings-section-title">
            <span className="material-icons">person</span>
            {t('settings.profile')}
          </h2>
          <div className="settings-item">
            <div>
              <div className="settings-label">{t('users.username')}</div>
              <div className="settings-value">{user?.username}</div>
            </div>
          </div>
          <div className="settings-item">
            <div>
              <div className="settings-label">{t('users.email')}</div>
              <div className="settings-value">{user?.email}</div>
            </div>
          </div>
          <div className="settings-item">
            <div>
              <div className="settings-label">{t('users.fullName')}</div>
              <div className="settings-value">{user?.fullName}</div>
            </div>
          </div>
          <div className="settings-item">
            <div>
              <div className="settings-label">{t('users.role')}</div>
              <div className="settings-value">
                <span className="badge badge-info">{t(`users.${user?.role}`)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="settings-section card">
          <h2 className="settings-section-title">
            <span className="material-icons">palette</span>
            {t('settings.theme')}
          </h2>
          <div className="settings-item">
            <div>
              <div className="settings-label">{t('settings.theme')}</div>
              <div className="settings-description">
                Choose between light and dark mode
              </div>
            </div>
            <div className="theme-buttons">
              <button
                className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                onClick={() => handleThemeChange('light')}
              >
                <span className="material-icons">light_mode</span>
                {t('settings.lightMode')}
              </button>
              <button
                className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                onClick={() => handleThemeChange('dark')}
              >
                <span className="material-icons">dark_mode</span>
                {t('settings.darkMode')}
              </button>
            </div>
          </div>
        </div>

        <div className="settings-section card">
          <h2 className="settings-section-title">
            <span className="material-icons">language</span>
            {t('settings.language')}
          </h2>
          <div className="settings-item">
            <div>
              <div className="settings-label">{t('settings.language')}</div>
              <div className="settings-description">
                Select your preferred language
              </div>
            </div>
            <select
              className="input language-select"
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
            >
              <option value="en">English</option>
              <option value="vi">Tiếng Việt</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

