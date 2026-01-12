import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  fetchOrdersAction,
  createOrderAction,
  updateOrderAction,
  deleteOrderAction
} from '../../redux/actions/orderActions';
import { fetchShippersAction } from '../../redux/actions/shipperActions';
import { selectOrders, selectOrdersLoading } from '../../redux/selectors/orderSelectors';
import { selectShippers } from '../../redux/selectors/shipperSelectors';
import OrderModal from './OrderModal';
import './Orders.css';

const Orders = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const orders = useSelector(selectOrders);
  const loading = useSelector(selectOrdersLoading);
  const shippers = useSelector(selectShippers);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    dispatch(fetchOrdersAction());
    dispatch(fetchShippersAction());
  }, [dispatch]);

  const handleCreate = () => {
    setSelectedOrder(null);
    setModalOpen(true);
  };

  const handleEdit = (order) => {
    setSelectedOrder(order);
    setModalOpen(true);
  };

  const handleDelete = (orderId) => {
    if (window.confirm(t('common.confirm'))) {
      dispatch(deleteOrderAction(orderId));
    }
  };

  const handleSave = (orderData) => {
    if (selectedOrder) {
      dispatch(updateOrderAction(selectedOrder.id, orderData));
    } else {
      dispatch(createOrderAction(orderData));
    }
    setModalOpen(false);
  };

  const filteredOrders = filter === 'all'
    ? orders
    : orders.filter(o => o.status === filter);

  return (
    <div className="orders-page">
      <div className="page-header">
        <h1 className="page-title">{t('orders.title')}</h1>
        <button className="btn btn-primary" onClick={handleCreate}>
          <span className="material-icons">add</span>
          {t('orders.create')}
        </button>
      </div>

      <div className="filter-bar">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          {t('orders.pending')}
        </button>
        <button
          className={`filter-btn ${filter === 'in_progress' ? 'active' : ''}`}
          onClick={() => setFilter('in_progress')}
        >
          {t('orders.inProgress')}
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          {t('orders.completed')}
        </button>
      </div>

      <div className="orders-table-container">
        {loading ? (
          <div className="loading">{t('common.loading')}</div>
        ) : (
          <table className="orders-table">
            <thead>
              <tr>
                <th>{t('orders.orderNumber')}</th>
                <th>{t('orders.customer')}</th>
                <th>{t('orders.pickup')}</th>
                <th>{t('orders.delivery')}</th>
                <th>{t('orders.shipper')}</th>
                <th>{t('orders.amount')}</th>
                <th>{t('orders.status')}</th>
                <th>{t('orders.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => {
                const shipper = shippers.find(s => s.id === order.shipperId);
                return (
                  <tr key={order.id}>
                    <td className="order-number-cell">{order.orderNumber}</td>
                    <td>
                      <div>{order.customerName}</div>
                      <div className="secondary-text">{order.customerPhone}</div>
                    </td>
                    <td>{order.pickupLocation?.address}</td>
                    <td>{order.deliveryLocation?.address}</td>
                    <td>{shipper?.fullName || '-'}</td>
                    <td>${order.totalAmount?.toLocaleString()}</td>
                    <td>
                      <span className={`badge badge-${getStatusColor(order.status)}`}>
                        {t(`orders.${order.status}`)}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="icon-btn"
                          onClick={() => handleEdit(order)}
                          title={t('common.edit')}
                        >
                          <span className="material-icons">edit</span>
                        </button>
                        <button
                          className="icon-btn danger"
                          onClick={() => handleDelete(order.id)}
                          title={t('common.delete')}
                        >
                          <span className="material-icons">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {modalOpen && (
        <OrderModal
          order={selectedOrder}
          shippers={shippers}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
};

const getStatusColor = (status) => {
  const colors = {
    pending: 'warning',
    assigned: 'info',
    in_progress: 'info',
    completed: 'success',
    cancelled: 'error'
  };
  return colors[status] || 'info';
};

export default Orders;

