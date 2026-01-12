import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '../Orders/OrderModal.css';

const ShipperModal = ({ shipper, onSave, onClose }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    vehicle: 'Motorcycle',
    licensePlate: '',
    status: 'active'
  });

  useEffect(() => {
    if (shipper) {
      setFormData({
        fullName: shipper.fullName || '',
        phone: shipper.phone || '',
        vehicle: shipper.vehicle || 'Motorcycle',
        licensePlate: shipper.licensePlate || '',
        status: shipper.status || 'active'
      });
    }
  }, [shipper]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{shipper ? t('shippers.edit') : t('shippers.create')}</h2>
          <button className="modal-close" onClick={onClose}>
            <span className="material-icons">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>{t('shippers.name')}</label>
            <input
              type="text"
              className="input"
              value={formData.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('shippers.phone')}</label>
            <input
              type="tel"
              className="input"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{t('shippers.vehicle')}</label>
              <select
                className="input"
                value={formData.vehicle}
                onChange={(e) => handleChange('vehicle', e.target.value)}
              >
                <option value="Motorcycle">Motorcycle</option>
                <option value="Car">Car</option>
                <option value="Truck">Truck</option>
              </select>
            </div>
            <div className="form-group">
              <label>{t('shippers.licensePlate')}</label>
              <input
                type="text"
                className="input"
                value={formData.licensePlate}
                onChange={(e) => handleChange('licensePlate', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>{t('shippers.status')}</label>
            <select
              className="input"
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
            >
              <option value="active">{t('shippers.active')}</option>
              <option value="inactive">{t('shippers.inactive')}</option>
              <option value="busy">{t('shippers.busy')}</option>
            </select>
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

export default ShipperModal;

