import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '../Orders/OrderModal.css';

const UserModal = ({ user, onSave, onClose }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    fullName: '',
    password: '',
    role: 'customer',
    status: 'active',
    permissions: []
  });

  const allPermissions = [
    'view_dashboard',
    'view_users',
    'edit_users',
    'view_orders',
    'edit_orders',
    'view_shippers',
    'edit_shippers',
    'view_routes',
    'edit_routes'
  ];

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || '',
        email: user.email || '',
        fullName: user.fullName || '',
        password: '',
        role: user.role || 'customer',
        status: user.status || 'active',
        permissions: user.permissions || []
      });
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSave = { ...formData };
    if (!dataToSave.password) {
      delete dataToSave.password;
    }
    onSave(dataToSave);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePermissionToggle = (permission) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{user ? t('users.edit') : t('users.create')}</h2>
          <button className="modal-close" onClick={onClose}>
            <span className="material-icons">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="form-group">
              <label>{t('users.username')}</label>
              <input
                type="text"
                className="input"
                value={formData.username}
                onChange={(e) => handleChange('username', e.target.value)}
                required
                disabled={!!user}
              />
            </div>
            <div className="form-group">
              <label>{t('users.email')}</label>
              <input
                type="email"
                className="input"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>{t('users.fullName')}</label>
            <input
              type="text"
              className="input"
              value={formData.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('users.password')} {user && '(leave blank to keep current)'}</label>
            <input
              type="password"
              className="input"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              required={!user}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{t('users.role')}</label>
              <select
                className="input"
                value={formData.role}
                onChange={(e) => handleChange('role', e.target.value)}
              >
                <option value="admin">{t('users.admin')}</option>
                <option value="shipper">{t('users.shipper')}</option>
                <option value="customer">{t('users.customer')}</option>
              </select>
            </div>
            <div className="form-group">
              <label>{t('users.status')}</label>
              <select
                className="input"
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
              >
                <option value="active">{t('users.active')}</option>
                <option value="inactive">{t('users.inactive')}</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>{t('users.permissions')}</label>
            <div className="permissions-grid">
              {allPermissions.map(permission => (
                <label key={permission} className="permission-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.permissions.includes(permission)}
                    onChange={() => handlePermissionToggle(permission)}
                  />
                  <span>{permission.replace(/_/g, ' ')}</span>
                </label>
              ))}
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

export default UserModal;

