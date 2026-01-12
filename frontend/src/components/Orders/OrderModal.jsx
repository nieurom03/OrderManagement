import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './OrderModal.css';

const OrderModal = ({ order, shippers, onSave, onClose }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    pickupLocation: { address: '', lat: 10.762622, lng: 106.660172 },
    deliveryLocation: { address: '', lat: 10.772622, lng: 106.670172 },
    items: [{ name: '', quantity: 1, price: 0 }],
    shipperId: '',
    status: 'pending'
  });

  useEffect(() => {
    if (order) {
      setFormData({
        customerName: order.customerName || '',
        customerPhone: order.customerPhone || '',
        pickupLocation: order.pickupLocation || { address: '', lat: 10.762622, lng: 106.660172 },
        deliveryLocation: order.deliveryLocation || { address: '', lat: 10.772622, lng: 106.670172 },
        items: order.items || [{ name: '', quantity: 1, price: 0 }],
        shipperId: order.shipperId || '',
        status: order.status || 'pending'
      });
    }
  }, [order]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalAmount = formData.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    onSave({ ...formData, totalAmount });
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLocationChange = (type, field, value) => {
    setFormData(prev => ({
      ...prev,
      [type]: { ...prev[type], [field]: value }
    }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{order ? t('orders.edit') : t('orders.create')}</h2>
          <button className="modal-close" onClick={onClose}>
            <span className="material-icons">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="form-group">
              <label>{t('orders.customer')}</label>
              <input
                type="text"
                className="input"
                value={formData.customerName}
                onChange={(e) => handleChange('customerName', e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>{t('orders.phone')}</label>
              <input
                type="tel"
                className="input"
                value={formData.customerPhone}
                onChange={(e) => handleChange('customerPhone', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>{t('orders.pickup')}</label>
            <input
              type="text"
              className="input"
              value={formData.pickupLocation.address}
              onChange={(e) => handleLocationChange('pickupLocation', 'address', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('orders.delivery')}</label>
            <input
              type="text"
              className="input"
              value={formData.deliveryLocation.address}
              onChange={(e) => handleLocationChange('deliveryLocation', 'address', e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{t('orders.shipper')}</label>
              <select
                className="input"
                value={formData.shipperId}
                onChange={(e) => handleChange('shipperId', e.target.value)}
              >
                <option value="">Select Shipper</option>
                {shippers.filter(s => s.status === 'active').map(shipper => (
                  <option key={shipper.id} value={shipper.id}>
                    {shipper.fullName}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>{t('orders.status')}</label>
              <select
                className="input"
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
              >
                <option value="pending">{t('orders.pending')}</option>
                <option value="assigned">{t('orders.assigned')}</option>
                <option value="in_progress">{t('orders.inProgress')}</option>
                <option value="completed">{t('orders.completed')}</option>
                <option value="cancelled">{t('orders.cancelled')}</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              {t('common.cancel')}
            </button>
            <button type="submit" className="btn btn-primary">
              {t('common.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;

