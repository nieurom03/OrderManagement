import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { MapContainer, TileLayer, Marker, Polyline, Popup } from 'react-leaflet';
import { fetchRoutesAction } from '../../redux/actions/routeActions';
import { fetchShippersAction } from '../../redux/actions/shipperActions';
import { fetchOrdersAction } from '../../redux/actions/orderActions';
import { selectRoutes, selectRoutesLoading } from '../../redux/selectors/routeSelectors';
import { selectShippers } from '../../redux/selectors/shipperSelectors';
import { selectOrders } from '../../redux/selectors/orderSelectors';
import 'leaflet/dist/leaflet.css';
import './Routes.css';

const Routes = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const routes = useSelector(selectRoutes);
  const loading = useSelector(selectRoutesLoading);
  const shippers = useSelector(selectShippers);
  const orders = useSelector(selectOrders);
  const [selectedRoute, setSelectedRoute] = useState(null);

  useEffect(() => {
    dispatch(fetchRoutesAction());
    dispatch(fetchShippersAction());
    dispatch(fetchOrdersAction());
  }, [dispatch]);

  const handleViewRoute = (route) => {
    setSelectedRoute(route);
  };

  return (
    <div className="routes-page">
      <div className="page-header">
        <h1 className="page-title">{t('routes.title')}</h1>
      </div>

      <div className="routes-container">
        <div className="routes-list">
          {loading ? (
            <div className="loading">{t('common.loading')}</div>
          ) : (
            routes.map(route => {
              const shipper = shippers.find(s => s.id === route.shipperId);
              const order = orders.find(o => o.id === route.orderId);
              return (
                <div
                  key={route.id}
                  className={`route-item card ${selectedRoute?.id === route.id ? 'selected' : ''}`}
                  onClick={() => handleViewRoute(route)}
                >
                  <div className="route-item-header">
                    <span className="material-icons">map</span>
                    <div>
                      <div className="route-shipper">{shipper?.fullName}</div>
                      <div className="route-order">{order?.orderNumber}</div>
                    </div>
                    <span className={`badge badge-${route.status === 'completed' ? 'success' : 'info'}`}>
                      {t(`routes.${route.status === 'in_progress' ? 'inProgress' : 'completed'}`)}
                    </span>
                  </div>
                  <div className="route-item-details">
                    <div className="route-detail">
                      <span className="material-icons">place</span>
                      <div>
                        <div className="detail-label">{t('routes.startPoint')}</div>
                        <div className="detail-value">{route.startPoint?.address}</div>
                      </div>
                    </div>
                    <div className="route-detail">
                      <span className="material-icons">flag</span>
                      <div>
                        <div className="detail-label">{t('routes.endPoint')}</div>
                        <div className="detail-value">{route.endPoint?.address}</div>
                      </div>
                    </div>
                    {route.distance > 0 && (
                      <div className="route-stats">
                        <span>{t('routes.distance')}: {route.distance} km</span>
                        <span>{t('routes.duration')}: {route.duration} min</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="routes-map">
          {selectedRoute ? (
            <MapContainer
              center={[selectedRoute.startPoint.lat, selectedRoute.startPoint.lng]}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              />
              <Marker position={[selectedRoute.startPoint.lat, selectedRoute.startPoint.lng]}>
                <Popup>Start: {selectedRoute.startPoint.address}</Popup>
              </Marker>
              <Marker position={[selectedRoute.endPoint.lat, selectedRoute.endPoint.lng]}>
                <Popup>End: {selectedRoute.endPoint.address}</Popup>
              </Marker>
              {selectedRoute.waypoints && selectedRoute.waypoints.length > 0 && (
                <>
                  {selectedRoute.waypoints.map((waypoint, idx) => (
                    <Marker key={idx} position={[waypoint.lat, waypoint.lng]}>
                      <Popup>Waypoint {idx + 1}</Popup>
                    </Marker>
                  ))}
                  <Polyline
                    positions={[
                      [selectedRoute.startPoint.lat, selectedRoute.startPoint.lng],
                      ...selectedRoute.waypoints.map(w => [w.lat, w.lng]),
                      [selectedRoute.endPoint.lat, selectedRoute.endPoint.lng]
                    ]}
                    color="#6264a7"
                  />
                </>
              )}
            </MapContainer>
          ) : (
            <div className="map-placeholder">
              <span className="material-icons">map</span>
              <p>{t('routes.viewMap')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Routes;

