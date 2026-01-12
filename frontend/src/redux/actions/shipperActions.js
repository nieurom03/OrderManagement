export const FETCH_SHIPPERS_REQUEST = 'FETCH_SHIPPERS_REQUEST';
export const FETCH_SHIPPERS_SUCCESS = 'FETCH_SHIPPERS_SUCCESS';
export const FETCH_SHIPPERS_FAILURE = 'FETCH_SHIPPERS_FAILURE';

export const CREATE_SHIPPER_REQUEST = 'CREATE_SHIPPER_REQUEST';
export const CREATE_SHIPPER_SUCCESS = 'CREATE_SHIPPER_SUCCESS';
export const CREATE_SHIPPER_FAILURE = 'CREATE_SHIPPER_FAILURE';

export const UPDATE_SHIPPER_REQUEST = 'UPDATE_SHIPPER_REQUEST';
export const UPDATE_SHIPPER_SUCCESS = 'UPDATE_SHIPPER_SUCCESS';
export const UPDATE_SHIPPER_FAILURE = 'UPDATE_SHIPPER_FAILURE';

export const DELETE_SHIPPER_REQUEST = 'DELETE_SHIPPER_REQUEST';
export const DELETE_SHIPPER_SUCCESS = 'DELETE_SHIPPER_SUCCESS';
export const DELETE_SHIPPER_FAILURE = 'DELETE_SHIPPER_FAILURE';

export const UPDATE_SHIPPER_LOCATION_REQUEST = 'UPDATE_SHIPPER_LOCATION_REQUEST';
export const UPDATE_SHIPPER_LOCATION_SUCCESS = 'UPDATE_SHIPPER_LOCATION_SUCCESS';
export const UPDATE_SHIPPER_LOCATION_FAILURE = 'UPDATE_SHIPPER_LOCATION_FAILURE';

export const fetchShippersAction = () => ({
  type: FETCH_SHIPPERS_REQUEST
});

export const fetchShippersSuccessAction = (shippers) => ({
  type: FETCH_SHIPPERS_SUCCESS,
  payload: shippers
});

export const fetchShippersFailureAction = (error) => ({
  type: FETCH_SHIPPERS_FAILURE,
  payload: error
});

export const createShipperAction = (shipperData) => ({
  type: CREATE_SHIPPER_REQUEST,
  payload: shipperData
});

export const createShipperSuccessAction = (shipper) => ({
  type: CREATE_SHIPPER_SUCCESS,
  payload: shipper
});

export const createShipperFailureAction = (error) => ({
  type: CREATE_SHIPPER_FAILURE,
  payload: error
});

export const updateShipperAction = (id, shipperData) => ({
  type: UPDATE_SHIPPER_REQUEST,
  payload: { id, shipperData }
});

export const updateShipperSuccessAction = (shipper) => ({
  type: UPDATE_SHIPPER_SUCCESS,
  payload: shipper
});

export const updateShipperFailureAction = (error) => ({
  type: UPDATE_SHIPPER_FAILURE,
  payload: error
});

export const deleteShipperAction = (id) => ({
  type: DELETE_SHIPPER_REQUEST,
  payload: id
});

export const deleteShipperSuccessAction = (id) => ({
  type: DELETE_SHIPPER_SUCCESS,
  payload: id
});

export const deleteShipperFailureAction = (error) => ({
  type: DELETE_SHIPPER_FAILURE,
  payload: error
});

export const updateShipperLocationAction = (id, location) => ({
  type: UPDATE_SHIPPER_LOCATION_REQUEST,
  payload: { id, location }
});

export const updateShipperLocationSuccessAction = (shipper) => ({
  type: UPDATE_SHIPPER_LOCATION_SUCCESS,
  payload: shipper
});

export const updateShipperLocationFailureAction = (error) => ({
  type: UPDATE_SHIPPER_LOCATION_FAILURE,
  payload: error
});

