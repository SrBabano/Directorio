import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-page">
      <h1>Dashboard Principal</h1>
      <div className="welcome-section">
        <h2>Bienvenido, {user?.username}!</h2>
        <p>Rol: <span className="user-role">{user?.role}</span></p>
        
        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Funcionalidades Disponibles</h3>
            <ul>
              <li>✅ Gestionar tu directorio personal de contactos</li>
              <li>✅ Agregar, editar y eliminar contactos</li>
              {user?.role === 'admin' && (
                <li>✅ Administrar usuarios del sistema</li>
              )}
              <li>✅ Ver y actualizar tu perfil</li>
            </ul>
          </div>
        </div>

        <div className="quick-actions">
          <h3>Acciones Rápidas</h3>
          <div className="action-buttons">
            <button 
              onClick={() => window.location.href = '/directorio'}
              className="action-btn primary"
            >
              Ir al Directorio
            </button>
            {user?.role === 'admin' && (
              <button 
                onClick={() => window.location.href = '/users'}
                className="action-btn secondary"
              >
                Administrar Usuarios
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
