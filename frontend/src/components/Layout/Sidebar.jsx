import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectMenuItems } from '../../redux/selectors/menuSelectors';
import { selectSidebarCollapsed } from '../../redux/selectors/settingsSelectors';
import './Sidebar.css';

const Sidebar = () => {
  const { t } = useTranslation();
  const menuItems = useSelector(selectMenuItems);
  const collapsed = useSelector(selectSidebarCollapsed);

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <span className="material-icons">local_shipping</span>
        {!collapsed && <span className="sidebar-title">Order Management</span>}
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
            title={collapsed ? t(`menu.${item.key}`) : ''}
          >
            <span className="material-icons">{item.icon}</span>
            {!collapsed && <span>{t(`menu.${item.key}`)}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

