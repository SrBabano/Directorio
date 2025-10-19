import React, { useState } from 'react';
import './UserRoleForm.css';

const UserRoleForm = ({ user, onRoleUpdate }) => {
  const [role, setRole] = useState(user.role);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onRoleUpdate(user.id, role);
    } catch (error) {
      console.error('Error updating role:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="role-form">
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        disabled={loading}
      >
        <option value="user">Usuario</option>
        <option value="admin">Administrador</option>
      </select>
      <button 
        type="submit" 
        disabled={loading || role === user.role}
        className="update-btn"
      >
        {loading ? 'Actualizando...' : 'Actualizar Rol'}
      </button>
    </form>
  );
};

export default UserRoleForm;
