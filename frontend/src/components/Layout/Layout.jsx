import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Sidebar from './Sidebar';
import Header from './Header';
import { fetchMenuAction } from '../../redux/actions/menuActions';
import './Layout.css';

const Layout = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchMenuAction());
  }, [dispatch]);

  return (
    <div className="layout">
      <Sidebar />
      <div className="layout-main">
        <Header />
        <main className="layout-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;

