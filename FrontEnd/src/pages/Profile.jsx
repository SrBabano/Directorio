import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000); // 1 segundo de delay
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <div>Cargando perfil...</div>;

  return (
    <div className="profile-page">
      <h1>Mi Perfil</h1>
      <div className="profile-card">
        <div className="profile-info">
          <div className="info-item">
            <label>Nombre de usuario:</label>
            <span>{user?.username}</span>
          </div>
          <div className="info-item">
            <label>Email:</label>
            <span>{user?.email}</span>
          </div>
          <div className="info-item">
            <label>Rol:</label>
            <span className={`role-badge ${user?.role}`}>{user?.role}</span>
          </div>
          <div className="info-item">
            <label>Miembro desde:</label>
            <span>
              {user?.created_at
                ? new Date(user.created_at).toLocaleDateString()
                : 'N/A'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
