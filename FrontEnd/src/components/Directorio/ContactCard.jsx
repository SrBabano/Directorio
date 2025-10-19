import React, { useState } from 'react';
import './ContactCard.css';

const ContactCard = ({ contact, onEdit, onDelete }) => {
  const [showActions, setShowActions] = useState(false);

  return (
    <div 
      className="contact-card"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="contact-header">
        <h3>{contact.nombre}</h3>
        {showActions && (
          <div className="contact-actions">
            <button onClick={() => onEdit(contact)} className="edit-btn">
              Editar
            </button>
            <button onClick={() => onDelete(contact.id)} className="delete-btn">
              Eliminar
            </button>
          </div>
        )}
      </div>
      <div className="contact-info">
        <p><strong>Email:</strong> {contact.email}</p>
        <p><strong>Teléfono:</strong> {contact.telefono || 'No especificado'}</p>
        <p><strong>Sexo:</strong> {contact.sexo}</p>
        <p><strong>Ocupación:</strong> {contact.ocupacion || 'No especificada'}</p>
      </div>
    </div>
  );
};

export default ContactCard;
