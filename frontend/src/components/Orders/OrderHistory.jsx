import React, { useEffect, useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectOrders } from '../../redux/selectors/orderSelectors';
import Pagination from '../common/Pagination';
import './OrderHistory.css';

const OrderHistory = ({ limit }) => {
  const { t } = useTranslation();
  const allOrders = useSelector(selectOrders);
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState('all');
  const [itemsPerPage, setItemsPerPage] = useState(limit || 10);

  // Filter orders
  const filteredOrders = useMemo(() => {
    return filter === 'all'
      ? allOrders
      : allOrders.filter(o => o.status === filter);
  }, [allOrders, filter]);

  // Sort by date (newest first)
  const sortedOrders = useMemo(() => {
    return [...filteredOrders].sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
  }, [filteredOrders]);

  // Pagination
  const totalPages = Math.ceil(sortedOrders.length / itemsPerPage);
  const currentOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return sortedOrders.slice(startIndex, endIndex);
  }, [sortedOrders, currentPage, itemsPerPage]);

  // Reset to page 1 when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  return (
    <div className="order-history">
      <div className="history-header">
        <div className="filter-bar">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => { setFilter('all'); setCurrentPage(1); }}
          >
            Tất cả ({allOrders.length})
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => { setFilter('completed'); setCurrentPage(1); }}
          >
            Hoàn thành ({allOrders.filter(o => o.status === 'completed').length})
          </button>
          <button
            className={`filter-btn ${filter === 'in_progress' ? 'active' : ''}`}
            onClick={() => { setFilter('in_progress'); setCurrentPage(1); }}
          >
            Đang giao ({allOrders.filter(o => o.status === 'in_progress').length})
          </button>
          <button
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => { setFilter('pending'); setCurrentPage(1); }}
          >
            Chờ xử lý ({allOrders.filter(o => o.status === 'pending').length})
          </button>
          <button
            className={`filter-btn ${filter === 'cancelled' ? 'active' : ''}`}
            onClick={() => { setFilter('cancelled'); setCurrentPage(1); }}
          >
            Đã hủy ({allOrders.filter(o => o.status === 'cancelled').length})
          </button>
        </div>
      </div>

      <div className="orders-table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Địa chỉ lấy hàng</th>
              <th>Địa chỉ giao hàng</th>
              <th>Sản phẩm</th>
              <th>Số tiền</th>
              <th>Trạng thái</th>
              <th>Ngày tạo</th>
            </tr>
          </thead>
          <tbody>
            {currentOrders.map(order => (
              <tr key={order.id}>
                <td className="order-number-cell">{order.orderNumber}</td>
                <td>
                  <div>{order.customerName}</div>
                  <div className="secondary-text">{order.customerPhone}</div>
                </td>
                <td className="address-cell">{order.pickupLocation?.address}</td>
                <td className="address-cell">{order.deliveryLocation?.address}</td>
                <td>
                  <div>{order.items[0]?.name}</div>
                  <div className="secondary-text">x{order.items[0]?.quantity}</div>
                </td>
                <td className="amount-cell">{formatCurrency(order.totalAmount)}</td>
                <td>
                  <span className={`badge badge-${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </td>
                <td className="date-cell">{formatDate(order.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedOrders.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={sortedOrders.length}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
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

const getStatusText = (status) => {
  const texts = {
    pending: 'Chờ xử lý',
    assigned: 'Đã chỉ định',
    in_progress: 'Đang giao',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy'
  };
  return texts[status] || status;
};

export default OrderHistory;

