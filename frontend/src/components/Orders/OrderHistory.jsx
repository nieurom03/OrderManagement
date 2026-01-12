import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectOrders } from '../../redux/selectors/orderSelectors';
import './OrderHistory.css';

const OrderHistory = ({ limit }) => {
  const { t } = useTranslation();
  const allOrders = useSelector(selectOrders);
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState('all');
  const itemsPerPage = limit || 10;

  // Filter orders
  const filteredOrders = filter === 'all'
    ? allOrders
    : allOrders.filter(o => o.status === filter);

  // Sort by date (newest first)
  const sortedOrders = [...filteredOrders].sort((a, b) => 
    new Date(b.createdAt) - new Date(a.createdAt)
  );

  // Pagination
  const totalPages = Math.ceil(sortedOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentOrders = sortedOrders.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
        <div className="history-stats">
          <div className="stat-item">
            <span className="stat-number">{allOrders.length}</span>
            <span className="stat-text">Tổng đơn</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{allOrders.filter(o => o.status === 'completed').length}</span>
            <span className="stat-text">Hoàn thành</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{allOrders.filter(o => o.status === 'in_progress').length}</span>
            <span className="stat-text">Đang giao</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {formatCurrency(allOrders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.totalAmount, 0))}
            </span>
            <span className="stat-text">Doanh thu</span>
          </div>
        </div>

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

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <span className="material-icons">chevron_left</span>
            Trước
          </button>
          
          <div className="pagination-numbers">
            {[...Array(totalPages)].map((_, index) => {
              const page = index + 1;
              // Show first, last, current, and adjacent pages
              if (
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1)
              ) {
                return (
                  <button
                    key={page}
                    className={`pagination-number ${page === currentPage ? 'active' : ''}`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </button>
                );
              } else if (page === currentPage - 2 || page === currentPage + 2) {
                return <span key={page} className="pagination-dots">...</span>;
              }
              return null;
            })}
          </div>

          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Sau
            <span className="material-icons">chevron_right</span>
          </button>
        </div>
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

