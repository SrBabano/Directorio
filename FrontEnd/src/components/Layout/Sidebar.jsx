import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ user, onLogout }) => {
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Directorio App</h2>
      </div>
      <nav className="sidebar-nav">
        <Link 
          to="/dashboard" 
          className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
        >
          Dashboard
        </Link>
        <Link 
          to="/directorio" 
          className={`nav-link ${location.pathname === '/directorio' ? 'active' : ''}`}
        >
          Directorio
        </Link>
        {user?.role === 'admin' && (
          <Link 
            to="/users" 
            className={`nav-link ${location.pathname === '/users' ? 'active' : ''}`}
          >
            Administrar Usuarios
          </Link>
        )}
        <Link 
          to="/profile" 
          className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}
        >
          Mi Perfil
        </Link>
        <button onClick={onLogout} className="logout-btn">
          Cerrar Sesión
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;