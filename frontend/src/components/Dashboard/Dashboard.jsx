import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { fetchOrdersAction } from '../../redux/actions/orderActions';
import { fetchShippersAction } from '../../redux/actions/shipperActions';
import { selectOrders } from '../../redux/selectors/orderSelectors';
import { selectShippers } from '../../redux/selectors/shipperSelectors';
import OrderHistory from '../Orders/OrderHistory';
import './Dashboard.css';

const Dashboard = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const orders = useSelector(selectOrders);
  const shippers = useSelector(selectShippers);

  useEffect(() => {
    dispatch(fetchOrdersAction());
    dispatch(fetchShippersAction());
  }, [dispatch]);

  const stats = {
    totalOrders: orders.length,
    activeShippers: shippers.filter(s => s.status === 'active').length,
    completedToday: orders.filter(o => {
      const today = new Date().toDateString();
      return o.completedAt && new Date(o.completedAt).toDateString() === today;
    }).length,
    revenue: orders
      .filter(o => o.status === 'completed')
      .reduce((sum, o) => sum + (o.totalAmount || 0), 0)
  };

  return (
    <div className="dashboard">
      <h1 className="page-title">{t('dashboard.title')}</h1>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--info-bg)' }}>
            <span className="material-icons" style={{ color: 'var(--info)' }}>shopping_cart</span>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalOrders}</div>
            <div className="stat-label">{t('dashboard.totalOrders')}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--success-bg)' }}>
            <span className="material-icons" style={{ color: 'var(--success)' }}>local_shipping</span>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.activeShippers}</div>
            <div className="stat-label">{t('dashboard.activeShippers')}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--warning-bg)' }}>
            <span className="material-icons" style={{ color: 'var(--warning)' }}>check_circle</span>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.completedToday}</div>
            <div className="stat-label">{t('dashboard.completedToday')}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--success-bg)' }}>
            <span className="material-icons" style={{ color: 'var(--success)' }}>attach_money</span>
          </div>
          <div className="stat-content">
            <div className="stat-value">${stats.revenue.toLocaleString()}</div>
            <div className="stat-label">{t('dashboard.revenue')}</div>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <OrderHistory limit={20} />
      </div>
    </div>
  );
};

export default Dashboard;

