import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  fetchShippersAction,
  createShipperAction,
  updateShipperAction,
  deleteShipperAction
} from '../../redux/actions/shipperActions';
import { selectShippers, selectShippersLoading } from '../../redux/selectors/shipperSelectors';
import ShipperModal from './ShipperModal';
import './Shippers.css';

const Shippers = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const shippers = useSelector(selectShippers);
  const loading = useSelector(selectShippersLoading);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedShipper, setSelectedShipper] = useState(null);

  useEffect(() => {
    dispatch(fetchShippersAction());
  }, [dispatch]);

  const handleCreate = () => {
    setSelectedShipper(null);
    setModalOpen(true);
  };

  const handleEdit = (shipper) => {
    setSelectedShipper(shipper);
    setModalOpen(true);
  };

  const handleDelete = (shipperId) => {
    if (window.confirm(t('common.confirm'))) {
      dispatch(deleteShipperAction(shipperId));
    }
  };

  const handleSave = (shipperData) => {
    if (selectedShipper) {
      dispatch(updateShipperAction(selectedShipper.id, shipperData));
    } else {
      dispatch(createShipperAction(shipperData));
    }
    setModalOpen(false);
  };

  return (
    <div className="shippers-page">
      <div className="page-header">
        <h1 className="page-title">{t('shippers.title')}</h1>
        <button className="btn btn-primary" onClick={handleCreate}>
          <span className="material-icons">add</span>
          {t('shippers.create')}
        </button>
      </div>

      <div className="shippers-grid">
        {loading ? (
          <div className="loading">{t('common.loading')}</div>
        ) : (
          shippers.map(shipper => (
            <div key={shipper.id} className="shipper-card card">
              <div className="shipper-header">
                <div className="shipper-avatar">
                  <span className="material-icons">person</span>
                </div>
                <div className="shipper-info">
                  <h3>{shipper.fullName}</h3>
                  <p>{shipper.phone}</p>
                </div>
                <span className={`badge badge-${shipper.status === 'active' ? 'success' : 'error'}`}>
                  {t(`shippers.${shipper.status}`)}
                </span>
              </div>

              <div className="shipper-details">
                <div className="shipper-detail-item">
                  <span className="material-icons">directions_car</span>
                  <div>
                    <div className="detail-label">{t('shippers.vehicle')}</div>
                    <div className="detail-value">{shipper.vehicle}</div>
                  </div>
                </div>
                <div className="shipper-detail-item">
                  <span className="material-icons">assignment</span>
                  <div>
                    <div className="detail-label">{t('shippers.licensePlate')}</div>
                    <div className="detail-value">{shipper.licensePlate}</div>
                  </div>
                </div>
                <div className="shipper-detail-item">
                  <span className="material-icons">star</span>
                  <div>
                    <div className="detail-label">{t('shippers.rating')}</div>
                    <div className="detail-value">{shipper.rating}/5.0</div>
                  </div>
                </div>
                <div className="shipper-detail-item">
                  <span className="material-icons">local_shipping</span>
                  <div>
                    <div className="detail-label">{t('shippers.totalDeliveries')}</div>
                    <div className="detail-value">{shipper.totalDeliveries}</div>
                  </div>
                </div>
              </div>

              <div className="shipper-actions">
                <button className="btn btn-secondary" onClick={() => handleEdit(shipper)}>
                  <span className="material-icons">edit</span>
                  {t('common.edit')}
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(shipper.id)}>
                  <span className="material-icons">delete</span>
                  {t('common.delete')}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {modalOpen && (
        <ShipperModal
          shipper={selectedShipper}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Shippers;

