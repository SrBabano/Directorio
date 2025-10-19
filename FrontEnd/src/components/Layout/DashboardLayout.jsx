import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Sidebar from './Sidebar';
import './DashboardLayout.css';

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-layout">
      <Sidebar user={user} onLogout={logout} />
      <div className="dashboard-content">
        <header className="dashboard-header">
          <h1>Sistema de Directorio</h1>
          <div className="user-info">
            <span>Bienvenido, {user?.username}</span>
            <span className="user-role">({user?.role})</span>
          </div>
        </header>
        <main className="dashboard-main">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
