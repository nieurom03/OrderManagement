import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  fetchUsersAction,
  createUserAction,
  updateUserAction,
  deleteUserAction
} from '../../redux/actions/userActions';
import { selectUsers, selectUsersLoading } from '../../redux/selectors/userSelectors';
import UserModal from './UserModal';
import '../Orders/Orders.css';
import './Users.css';

const Users = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const users = useSelector(selectUsers);
  const loading = useSelector(selectUsersLoading);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    dispatch(fetchUsersAction());
  }, [dispatch]);

  const handleCreate = () => {
    setSelectedUser(null);
    setModalOpen(true);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setModalOpen(true);
  };

  const handleDelete = (userId) => {
    if (window.confirm(t('common.confirm'))) {
      dispatch(deleteUserAction(userId));
    }
  };

  const handleSave = (userData) => {
    if (selectedUser) {
      dispatch(updateUserAction(selectedUser.id, userData));
    } else {
      dispatch(createUserAction(userData));
    }
    setModalOpen(false);
  };

  return (
    <div className="users-page">
      <div className="page-header">
        <h1 className="page-title">{t('users.title')}</h1>
        <button className="btn btn-primary" onClick={handleCreate}>
          <span className="material-icons">add</span>
          {t('users.create')}
        </button>
      </div>

      <div className="orders-table-container">
        {loading ? (
          <div className="loading">{t('common.loading')}</div>
        ) : (
          <table className="orders-table">
            <thead>
              <tr>
                <th>{t('users.username')}</th>
                <th>{t('users.email')}</th>
                <th>{t('users.fullName')}</th>
                <th>{t('users.role')}</th>
                <th>{t('users.status')}</th>
                <th>{t('users.createdAt')}</th>
                <th>{t('users.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td className="order-number-cell">{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.fullName}</td>
                  <td>
                    <span className={`badge badge-${getRoleColor(user.role)}`}>
                      {t(`users.${user.role}`)}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${user.status === 'active' ? 'success' : 'error'}`}>
                      {t(`users.${user.status}`)}
                    </span>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="icon-btn"
                        onClick={() => handleEdit(user)}
                        title={t('common.edit')}
                      >
                        <span className="material-icons">edit</span>
                      </button>
                      <button
                        className="icon-btn danger"
                        onClick={() => handleDelete(user.id)}
                        title={t('common.delete')}
                      >
                        <span className="material-icons">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalOpen && (
        <UserModal
          user={selectedUser}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
};

const getRoleColor = (role) => {
  const colors = {
    admin: 'error',
    shipper: 'info',
    customer: 'success'
  };
  return colors[role] || 'info';
};

export default Users;

