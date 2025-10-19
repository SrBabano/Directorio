import React, { useState, useEffect } from 'react';
import ContactList from '../components/Directorio/ContactList';
import ContactForm from '../components/Directorio/ContactForm';
import { directorioService } from '../services/directorio';
import './DirectorioPage.css';

const DirectorioPage = () => {
  const [contacts, setContacts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const data = await directorioService.getMyContacts();
      setContacts(data);
    } catch (error) {
      console.error('Error loading contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateContact = async (contactData) => {
    try {
      await directorioService.createContact(contactData);
      setShowForm(false);
      loadContacts();
    } catch (error) {
      console.error('Error creating contact:', error);
      alert('Error al crear el contacto');
    }
  };

  const handleUpdateContact = async (contactData) => {
    try {
      await directorioService.updateContact(editingContact.id, contactData);
      setEditingContact(null);
      loadContacts();
    } catch (error) {
      console.error('Error updating contact:', error);
      alert('Error al actualizar el contacto');
    }
  };

  const handleDeleteContact = async (contactId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este contacto?')) {
      try {
        await directorioService.deleteContact(contactId);
        loadContacts();
      } catch (error) {
        console.error('Error deleting contact:', error);
        alert('Error al eliminar el contacto');
      }
    }
  };

  if (loading) {
    return <div className="loading">Cargando contactos...</div>;
  }

  return (
    <div className="directorio-page">
      <div className="page-header">
        <h1>Mi Directorio</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="new-contact-btn"
        >
          Nuevo Contacto
        </button>
      </div>

      <ContactList
        contacts={contacts}
        onEdit={setEditingContact}
        onDelete={handleDeleteContact}
      />

      {(showForm || editingContact) && (
        <ContactForm
          contact={editingContact}
          onSubmit={editingContact ? handleUpdateContact : handleCreateContact}
          onCancel={() => {
            setShowForm(false);
            setEditingContact(null);
          }}
        />
      )}
    </div>
  );
};

export default DirectorioPage;
