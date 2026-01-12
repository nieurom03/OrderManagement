import { call, put, takeLatest } from 'redux-saga/effects';
import api from '../../services/api';
import {
  FETCH_CHAT_CONTACTS_REQUEST,
  FETCH_CONVERSATION_REQUEST,
  SEND_MESSAGE_REQUEST,
  MARK_AS_READ_REQUEST,
  FETCH_UNREAD_COUNT_REQUEST,
  fetchChatContactsSuccess,
  fetchChatContactsFailure,
  fetchConversationSuccess,
  fetchConversationFailure,
  sendMessageSuccess,
  sendMessageFailure,
  markAsReadSuccess,
  markAsReadFailure,
  fetchUnreadCountSuccess,
  fetchUnreadCountFailure,
  fetchChatContactsRequest,
} from '../actions/chatActions';

function* fetchChatContactsSaga() {
  try {
    const response = yield call(api.get, '/chat/contacts');
    yield put(fetchChatContactsSuccess(response.data));
  } catch (error) {
    yield put(fetchChatContactsFailure(error.response?.data?.error || 'Failed to fetch contacts'));
  }
}

function* fetchConversationSaga(action) {
  try {
    const otherUserId = action.payload;
    const response = yield call(api.get, `/chat/conversation/${otherUserId}`);
    yield put(fetchConversationSuccess(response.data));
  } catch (error) {
    yield put(fetchConversationFailure(error.response?.data?.error || 'Failed to fetch conversation'));
  }
}

function* sendMessageSaga(action) {
  try {
    const { receiverId, message } = action.payload;
    const response = yield call(api.post, '/chat/send', { receiverId, message });
    yield put(sendMessageSuccess(response.data));
    // Refresh contacts to update last message
    yield put(fetchChatContactsRequest());
  } catch (error) {
    yield put(sendMessageFailure(error.response?.data?.error || 'Failed to send message'));
  }
}

function* markAsReadSaga(action) {
  try {
    const otherUserId = action.payload;
    yield call(api.post, '/chat/mark-read', { otherUserId });
    yield put(markAsReadSuccess());
    // Refresh unread count
    const unreadResponse = yield call(api.get, '/chat/unread-count');
    yield put(fetchUnreadCountSuccess(unreadResponse.data.unreadCount));
  } catch (error) {
    yield put(markAsReadFailure(error.response?.data?.error || 'Failed to mark as read'));
  }
}

function* fetchUnreadCountSaga() {
  try {
    const response = yield call(api.get, '/chat/unread-count');
    yield put(fetchUnreadCountSuccess(response.data.unreadCount));
  } catch (error) {
    yield put(fetchUnreadCountFailure(error.response?.data?.error || 'Failed to fetch unread count'));
  }
}

export default function* chatSaga() {
  yield takeLatest(FETCH_CHAT_CONTACTS_REQUEST, fetchChatContactsSaga);
  yield takeLatest(FETCH_CONVERSATION_REQUEST, fetchConversationSaga);
  yield takeLatest(SEND_MESSAGE_REQUEST, sendMessageSaga);
  yield takeLatest(MARK_AS_READ_REQUEST, markAsReadSaga);
  yield takeLatest(FETCH_UNREAD_COUNT_REQUEST, fetchUnreadCountSaga);
}

