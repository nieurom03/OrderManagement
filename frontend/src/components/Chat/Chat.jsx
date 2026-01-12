import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  fetchChatContactsRequest,
  fetchConversationRequest,
  sendMessageRequest,
  markAsReadRequest,
  selectContact,
  clearMessages,
  fetchUnreadCountRequest
} from '../../redux/actions/chatActions';
import {
  selectChatContacts,
  selectChatMessages,
  selectSelectedContact,
  selectChatLoading
} from '../../redux/selectors/chatSelectors';
import NewChatModal from './NewChatModal';
import './Chat.css';

const Chat = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const contacts = useSelector(selectChatContacts);
  const messages = useSelector(selectChatMessages);
  const selectedContact = useSelector(selectSelectedContact);
  const loading = useSelector(selectChatLoading);
  
  const [messageInput, setMessageInput] = useState('');
  const [isNewChatModalOpen, setIsNewChatModalOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const pollIntervalRef = useRef(null);

  useEffect(() => {
    dispatch(fetchChatContactsRequest());
    dispatch(fetchUnreadCountRequest());

    // Poll for new messages every 3 seconds
    pollIntervalRef.current = setInterval(() => {
      dispatch(fetchChatContactsRequest());
      if (selectedContact) {
        dispatch(fetchConversationRequest(selectedContact.id));
      }
    }, 3000);

    return () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
    };
  }, [dispatch, selectedContact]);

  useEffect(() => {
    // Add small delay to ensure DOM is rendered
    const timer = setTimeout(() => {
      scrollToBottom();
    }, 100);
    
    return () => clearTimeout(timer);
  }, [messages]);

  const scrollToBottom = () => {
    // Use both methods to ensure scroll works
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
    // Also try scrollIntoView as backup
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'auto', block: 'end' });
    }
  };

  const handleNewChat = (user) => {
    // Select the user and start a new conversation
    dispatch(selectContact(user));
    dispatch(fetchConversationRequest(user.id));
    setIsNewChatModalOpen(false);
    // Scroll to bottom after loading conversation
    setTimeout(scrollToBottom, 200);
  };

  const handleSelectContact = (contact) => {
    dispatch(selectContact(contact));
    dispatch(fetchConversationRequest(contact.id));
    dispatch(markAsReadRequest(contact.id));
    // Scroll to bottom after loading conversation
    setTimeout(scrollToBottom, 200);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedContact) return;

    dispatch(sendMessageRequest(selectedContact.id, messageInput.trim()));
    setMessageInput('');
    // Scroll to bottom after sending
    setTimeout(scrollToBottom, 100);
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / 3600000);
    
    if (hours < 24) {
      return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    } else if (hours < 168) { // 7 days
      return date.toLocaleDateString('vi-VN', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-sidebar">
        <div className="chat-sidebar-header">
          <h2>{t('chat.title')}</h2>
          <button 
            className="new-chat-btn" 
            onClick={() => setIsNewChatModalOpen(true)}
            title={t('chat.newChat')}
          >
            <span className="material-icons">edit</span>
          </button>
        </div>
        <div className="chat-contacts-list">
          {contacts.map(contact => (
            <div
              key={contact.id}
              className={`chat-contact-item ${selectedContact?.id === contact.id ? 'active' : ''}`}
              onClick={() => handleSelectContact(contact)}
            >
              <div className="contact-avatar">
                {contact.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="contact-info">
                <div className="contact-header">
                  <span className="contact-name">{contact.fullName}</span>
                  {contact.lastMessageTime && (
                    <span className="contact-time">{formatTime(contact.lastMessageTime)}</span>
                  )}
                </div>
                <div className="contact-message-preview">
                  {contact.lastMessage}
                </div>
              </div>
              {contact.unreadCount > 0 && (
                <div className="unread-badge">{contact.unreadCount}</div>
              )}
            </div>
          ))}
          {contacts.length === 0 && (
            <div className="no-contacts">
              <p>{t('chat.noContacts')}</p>
            </div>
          )}
        </div>
      </div>

      <div className="chat-main">
        {selectedContact ? (
          <>
            <div className="chat-main-header">
              <div className="contact-avatar-large">
                {selectedContact.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="contact-details">
                <h3>{selectedContact.fullName}</h3>
                <span className="contact-role">{selectedContact.role}</span>
              </div>
            </div>

            <div className="chat-messages" ref={messagesContainerRef}>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`message ${message.senderId === selectedContact.id ? 'received' : 'sent'}`}
                >
                  <div className="message-content">
                    <div className="message-bubble">
                      {message.message}
                    </div>
                    <div className="message-time">
                      {formatTime(message.timestamp)}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-container">
              <form onSubmit={handleSendMessage} className="chat-input-form">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={t('chat.typePlaceholder')}
                  className="chat-input"
                />
                <button 
                  type="submit" 
                  className="chat-send-button"
                  disabled={!messageInput.trim() || loading}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 10L18 2L11 18L9 11L2 10Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="no-chat-selected">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="38" stroke="currentColor" strokeWidth="2"/>
              <path d="M25 35C25 32 27 30 30 30H50C53 30 55 32 55 35V45C55 48 53 50 50 50H35L25 55V35Z" stroke="currentColor" strokeWidth="2"/>
              <circle cx="33" cy="40" r="2" fill="currentColor"/>
              <circle cx="40" cy="40" r="2" fill="currentColor"/>
              <circle cx="47" cy="40" r="2" fill="currentColor"/>
            </svg>
            <p>{t('chat.selectContact')}</p>
          </div>
        )}
      </div>

      <NewChatModal
        isOpen={isNewChatModalOpen}
        onClose={() => setIsNewChatModalOpen(false)}
        onSelectUser={handleNewChat}
      />
    </div>
  );
};

export default Chat;

