import {
  FETCH_CHAT_CONTACTS_REQUEST,
  FETCH_CHAT_CONTACTS_SUCCESS,
  FETCH_CHAT_CONTACTS_FAILURE,
  FETCH_CONVERSATION_REQUEST,
  FETCH_CONVERSATION_SUCCESS,
  FETCH_CONVERSATION_FAILURE,
  SEND_MESSAGE_REQUEST,
  SEND_MESSAGE_SUCCESS,
  SEND_MESSAGE_FAILURE,
  MARK_AS_READ_SUCCESS,
  FETCH_UNREAD_COUNT_SUCCESS,
  SELECT_CONTACT,
  CLEAR_MESSAGES,
} from '../actions/chatActions';

const initialState = {
  contacts: [],
  messages: [],
  selectedContact: null,
  unreadCount: 0,
  loading: false,
  error: null,
};

const chatReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_CHAT_CONTACTS_REQUEST:
    case FETCH_CONVERSATION_REQUEST:
    case SEND_MESSAGE_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_CHAT_CONTACTS_SUCCESS:
      return {
        ...state,
        contacts: action.payload,
        loading: false,
      };

    case FETCH_CONVERSATION_SUCCESS:
      return {
        ...state,
        messages: action.payload,
        loading: false,
      };

    case SEND_MESSAGE_SUCCESS:
      return {
        ...state,
        messages: [...state.messages, action.payload],
        loading: false,
      };

    case FETCH_CHAT_CONTACTS_FAILURE:
    case FETCH_CONVERSATION_FAILURE:
    case SEND_MESSAGE_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case MARK_AS_READ_SUCCESS:
      return {
        ...state,
        contacts: state.contacts.map(contact =>
          contact.id === state.selectedContact?.id
            ? { ...contact, unreadCount: 0 }
            : contact
        ),
      };

    case FETCH_UNREAD_COUNT_SUCCESS:
      return {
        ...state,
        unreadCount: action.payload,
      };

    case SELECT_CONTACT:
      return {
        ...state,
        selectedContact: action.payload,
      };

    case CLEAR_MESSAGES:
      return {
        ...state,
        messages: [],
      };

    default:
      return state;
  }
};

export default chatReducer;

