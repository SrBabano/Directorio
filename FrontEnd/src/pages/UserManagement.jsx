import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import UserList from '../components/Users/UserList';
import { userService } from '../services/users';
import './UserManagement.css';

const UserManagement = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role === 'admin') {
      loadUsers();
    }
  }, [user]);

  const loadUsers = async () => {
    try {
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleUpdate = async (userId, newRole) => {
    try {
      await userService.updateUserRole(userId, newRole);
      await loadUsers(); // Recargar la lista
      alert('Rol actualizado exitosamente');
    } catch (error) {
      console.error('Error updating role:', error);
      alert('Error al actualizar el rol');
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="access-denied">
        <h2>Acceso Denegado</h2>
        <p>No tienes permisos para acceder a esta sección.</p>
      </div>
    );
  }

  if (loading) {
    return <div className="loading">Cargando usuarios...</div>;
  }

  return (
    <div className="user-management">
      <UserList users={users} onRoleUpdate={handleRoleUpdate} />
    </div>
  );
};

export default UserManagement;