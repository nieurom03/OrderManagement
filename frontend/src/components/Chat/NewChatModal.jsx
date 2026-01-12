import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';
import './NewChatModal.css';

const NewChatModal = ({ isOpen, onClose, onSelectUser }) => {
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetchAvailableUsers();
    }
  }, [isOpen]);

  const fetchAvailableUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/chat/available-users');
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user =>
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectUser = (user) => {
    onSelectUser(user);
    onClose();
    setSearchTerm('');
  };

  if (!isOpen) return null;

  return (
    <div className="new-chat-modal-overlay" onClick={onClose}>
      <div className="new-chat-modal" onClick={(e) => e.stopPropagation()}>
        <div className="new-chat-modal-header">
          <h3>{t('chat.newChat')}</h3>
          <button className="modal-close-btn" onClick={onClose}>
            <span className="material-icons">close</span>
          </button>
        </div>

        <div className="new-chat-modal-search">
          <span className="material-icons">search</span>
          <input
            type="text"
            placeholder={t('chat.searchUsers')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />
        </div>

        <div className="new-chat-modal-body">
          {loading ? (
            <div className="new-chat-loading">{t('common.loading')}</div>
          ) : filteredUsers.length > 0 ? (
            <div className="new-chat-users-list">
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="new-chat-user-item"
                  onClick={() => handleSelectUser(user)}
                >
                  <div className="new-chat-user-avatar">
                    {user.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div className="new-chat-user-info">
                    <div className="new-chat-user-name">{user.fullName}</div>
                    <div className="new-chat-user-meta">
                      <span className="new-chat-user-role">{user.role}</span>
                      <span className="new-chat-user-separator">•</span>
                      <span className="new-chat-user-username">@{user.username}</span>
                    </div>
                  </div>
                  <span className="material-icons new-chat-arrow">chevron_right</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="new-chat-no-users">
              {searchTerm ? t('chat.noUsersFound') : t('chat.noAvailableUsers')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewChatModal;

