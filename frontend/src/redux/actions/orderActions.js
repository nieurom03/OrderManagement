export const FETCH_ORDERS_REQUEST = 'FETCH_ORDERS_REQUEST';
export const FETCH_ORDERS_SUCCESS = 'FETCH_ORDERS_SUCCESS';
export const FETCH_ORDERS_FAILURE = 'FETCH_ORDERS_FAILURE';

export const CREATE_ORDER_REQUEST = 'CREATE_ORDER_REQUEST';
export const CREATE_ORDER_SUCCESS = 'CREATE_ORDER_SUCCESS';
export const CREATE_ORDER_FAILURE = 'CREATE_ORDER_FAILURE';

export const UPDATE_ORDER_REQUEST = 'UPDATE_ORDER_REQUEST';
export const UPDATE_ORDER_SUCCESS = 'UPDATE_ORDER_SUCCESS';
export const UPDATE_ORDER_FAILURE = 'UPDATE_ORDER_FAILURE';

export const DELETE_ORDER_REQUEST = 'DELETE_ORDER_REQUEST';
export const DELETE_ORDER_SUCCESS = 'DELETE_ORDER_SUCCESS';
export const DELETE_ORDER_FAILURE = 'DELETE_ORDER_FAILURE';

export const ASSIGN_SHIPPER_REQUEST = 'ASSIGN_SHIPPER_REQUEST';
export const ASSIGN_SHIPPER_SUCCESS = 'ASSIGN_SHIPPER_SUCCESS';
export const ASSIGN_SHIPPER_FAILURE = 'ASSIGN_SHIPPER_FAILURE';

export const fetchOrdersAction = (filters) => ({
  type: FETCH_ORDERS_REQUEST,
  payload: filters
});

export const fetchOrdersSuccessAction = (orders) => ({
  type: FETCH_ORDERS_SUCCESS,
  payload: orders
});

export const fetchOrdersFailureAction = (error) => ({
  type: FETCH_ORDERS_FAILURE,
  payload: error
});

export const createOrderAction = (orderData) => ({
  type: CREATE_ORDER_REQUEST,
  payload: orderData
});

export const createOrderSuccessAction = (order) => ({
  type: CREATE_ORDER_SUCCESS,
  payload: order
});

export const createOrderFailureAction = (error) => ({
  type: CREATE_ORDER_FAILURE,
  payload: error
});

export const updateOrderAction = (id, orderData) => ({
  type: UPDATE_ORDER_REQUEST,
  payload: { id, orderData }
});

export const updateOrderSuccessAction = (order) => ({
  type: UPDATE_ORDER_SUCCESS,
  payload: order
});

export const updateOrderFailureAction = (error) => ({
  type: UPDATE_ORDER_FAILURE,
  payload: error
});

export const deleteOrderAction = (id) => ({
  type: DELETE_ORDER_REQUEST,
  payload: id
});

export const deleteOrderSuccessAction = (id) => ({
  type: DELETE_ORDER_SUCCESS,
  payload: id
});

export const deleteOrderFailureAction = (error) => ({
  type: DELETE_ORDER_FAILURE,
  payload: error
});

export const assignShipperAction = (orderId, shipperId) => ({
  type: ASSIGN_SHIPPER_REQUEST,
  payload: { orderId, shipperId }
});

export const assignShipperSuccessAction = (order) => ({
  type: ASSIGN_SHIPPER_SUCCESS,
  payload: order
});

export const assignShipperFailureAction = (error) => ({
  type: ASSIGN_SHIPPER_FAILURE,
  payload: error
});

