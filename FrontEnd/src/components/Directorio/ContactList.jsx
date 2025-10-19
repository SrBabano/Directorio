import React from 'react';
import ContactCard from './ContactCard';
import './ContactList.css';

const ContactList = ({ contacts, onEdit, onDelete }) => {
  if (contacts.length === 0) {
    return (
      <div className="no-contacts">
        <p>No hay contactos en tu directorio.</p>
        <p>¡Haz clic en "Nuevo Contacto" para agregar uno!</p>
      </div>
    );
  }

  return (
    <div className="contact-list">
      {contacts.map(contact => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ContactList;
