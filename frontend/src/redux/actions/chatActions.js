export const FETCH_CHAT_CONTACTS_REQUEST = 'FETCH_CHAT_CONTACTS_REQUEST';
export const FETCH_CHAT_CONTACTS_SUCCESS = 'FETCH_CHAT_CONTACTS_SUCCESS';
export const FETCH_CHAT_CONTACTS_FAILURE = 'FETCH_CHAT_CONTACTS_FAILURE';

export const FETCH_CONVERSATION_REQUEST = 'FETCH_CONVERSATION_REQUEST';
export const FETCH_CONVERSATION_SUCCESS = 'FETCH_CONVERSATION_SUCCESS';
export const FETCH_CONVERSATION_FAILURE = 'FETCH_CONVERSATION_FAILURE';

export const SEND_MESSAGE_REQUEST = 'SEND_MESSAGE_REQUEST';
export const SEND_MESSAGE_SUCCESS = 'SEND_MESSAGE_SUCCESS';
export const SEND_MESSAGE_FAILURE = 'SEND_MESSAGE_FAILURE';

export const MARK_AS_READ_REQUEST = 'MARK_AS_READ_REQUEST';
export const MARK_AS_READ_SUCCESS = 'MARK_AS_READ_SUCCESS';
export const MARK_AS_READ_FAILURE = 'MARK_AS_READ_FAILURE';

export const FETCH_UNREAD_COUNT_REQUEST = 'FETCH_UNREAD_COUNT_REQUEST';
export const FETCH_UNREAD_COUNT_SUCCESS = 'FETCH_UNREAD_COUNT_SUCCESS';
export const FETCH_UNREAD_COUNT_FAILURE = 'FETCH_UNREAD_COUNT_FAILURE';

export const SELECT_CONTACT = 'SELECT_CONTACT';
export const CLEAR_MESSAGES = 'CLEAR_MESSAGES';

export const fetchChatContactsRequest = () => ({
  type: FETCH_CHAT_CONTACTS_REQUEST,
});

export const fetchChatContactsSuccess = (contacts) => ({
  type: FETCH_CHAT_CONTACTS_SUCCESS,
  payload: contacts,
});

export const fetchChatContactsFailure = (error) => ({
  type: FETCH_CHAT_CONTACTS_FAILURE,
  payload: error,
});

export const fetchConversationRequest = (otherUserId) => ({
  type: FETCH_CONVERSATION_REQUEST,
  payload: otherUserId,
});

export const fetchConversationSuccess = (messages) => ({
  type: FETCH_CONVERSATION_SUCCESS,
  payload: messages,
});

export const fetchConversationFailure = (error) => ({
  type: FETCH_CONVERSATION_FAILURE,
  payload: error,
});

export const sendMessageRequest = (receiverId, message) => ({
  type: SEND_MESSAGE_REQUEST,
  payload: { receiverId, message },
});

export const sendMessageSuccess = (message) => ({
  type: SEND_MESSAGE_SUCCESS,
  payload: message,
});

export const sendMessageFailure = (error) => ({
  type: SEND_MESSAGE_FAILURE,
  payload: error,
});

export const markAsReadRequest = (otherUserId) => ({
  type: MARK_AS_READ_REQUEST,
  payload: otherUserId,
});

export const markAsReadSuccess = () => ({
  type: MARK_AS_READ_SUCCESS,
});

export const markAsReadFailure = (error) => ({
  type: MARK_AS_READ_FAILURE,
  payload: error,
});

export const fetchUnreadCountRequest = () => ({
  type: FETCH_UNREAD_COUNT_REQUEST,
});

export const fetchUnreadCountSuccess = (count) => ({
  type: FETCH_UNREAD_COUNT_SUCCESS,
  payload: count,
});

export const fetchUnreadCountFailure = (error) => ({
  type: FETCH_UNREAD_COUNT_FAILURE,
  payload: error,
});

export const selectContact = (contact) => ({
  type: SELECT_CONTACT,
  payload: contact,
});

export const clearMessages = () => ({
  type: CLEAR_MESSAGES,
});

