import React from 'react';
import UserRoleForm from './UserRoleForm';
import './UserList.css';

const UserList = ({ users, onRoleUpdate }) => {
  return (
    <div className="user-list">
      <h2>Administración de Usuarios</h2>
      <div className="users-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <div className="user-info">
              <h3>{user.username}</h3>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Rol actual:</strong> 
                <span className={`role-badge ${user.role}`}>
                  {user.role}
                </span>
              </p>
              <p><strong>Registrado:</strong> {new Date(user.created_at).toLocaleDateString()}</p>
            </div>
            <UserRoleForm 
              user={user} 
              onRoleUpdate={onRoleUpdate}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;