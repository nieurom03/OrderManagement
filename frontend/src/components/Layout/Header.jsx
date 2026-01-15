import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { logoutAction } from '../../redux/actions/authActions';
import { toggleSidebarAction, setThemeAction } from '../../redux/actions/settingsActions';
import { fetchUnreadCountRequest } from '../../redux/actions/chatActions';
import { selectUser } from '../../redux/selectors/authSelectors';
import { selectTheme } from '../../redux/selectors/settingsSelectors';
import { selectChatUnreadCount } from '../../redux/selectors/chatSelectors';
import './Header.css';

const Header = ({ onMenuClick }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const theme = useSelector(selectTheme);
  const unreadCount = useSelector(selectChatUnreadCount);

  useEffect(() => {
    // Poll unread count every 5 seconds
    const interval = setInterval(() => {
      dispatch(fetchUnreadCountRequest());
    }, 5000);

    dispatch(fetchUnreadCountRequest());

    return () => clearInterval(interval);
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logoutAction());
  };

  const handleToggleSidebar = () => {
    // On mobile, use mobile menu toggle
    if (window.innerWidth <= 768 && onMenuClick) {
      onMenuClick();
    } else {
      // On desktop, toggle sidebar collapse
      dispatch(toggleSidebarAction());
    }
  };

  const handleToggleTheme = () => {
    dispatch(setThemeAction(theme === 'light' ? 'dark' : 'light'));
  };

  const handleSettings = () => {
    navigate('/settings');
  };

  return (
    <header className="header">
      <button className="header-menu-btn" onClick={handleToggleSidebar}>
        <span className="material-icons">menu</span>
      </button>
      <div className="header-right">
        <div className="header-user">
          <span className="header-user-name">{user?.fullName}</span>
          <span className="header-user-role">{user?.role}</span>
        </div>
        
        <button 
          className="header-icon-btn chat-btn" 
          onClick={() => navigate('/chat')} 
          title={t('chat.title')}
        >
          <span className="material-icons">chat</span>
          {unreadCount > 0 && (
            <span className="chat-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>
          )}
        </button>

        <button 
          className="header-icon-btn" 
          onClick={handleToggleTheme} 
          title={theme === 'light' ? t('settings.darkMode') : t('settings.lightMode')}
        >
          <span className="material-icons">
            {theme === 'light' ? 'dark_mode' : 'light_mode'}
          </span>
        </button>

        <button 
          className="header-icon-btn" 
          onClick={handleSettings} 
          title={t('settings.title')}
        >
          <span className="material-icons">settings</span>
        </button>

        <button className="header-logout-btn" onClick={handleLogout} title={t('auth.logout')}>
          <span className="material-icons">logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;

