const Directorio = require('../models/Directorio');
const { validationResult } = require('express-validator');

const directorioController = {
  getMyContacts: async (req, res) => {
    try {
      const contacts = await Directorio.findByUserId(req.user.id);
      res.json(contacts);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  createContact: async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { nombre, email, telefono, sexo, ocupacion } = req.body;
      
      const contactId = await Directorio.create({
        nombre,
        email,
        telefono,
        sexo,
        ocupacion,
        user_id: req.user.id
      });

      res.status(201).json({
        message: 'Contact created successfully',
        contactId
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  updateContact: async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const { nombre, email, telefono, sexo, ocupacion } = req.body;

      // Verify ownership
      const contact = await Directorio.findById(id);
      if (!contact || contact.user_id !== req.user.id) {
        return res.status(404).json({ message: 'Contact not found' });
      }

      await Directorio.update(id, {
        nombre,
        email,
        telefono,
        sexo,
        ocupacion
      });

      res.json({ message: 'Contact updated successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  deleteContact: async (req, res) => {
    try {
      const { id } = req.params;

      // Verify ownership
      const contact = await Directorio.findById(id);
      if (!contact || contact.user_id !== req.user.id) {
        return res.status(404).json({ message: 'Contact not found' });
      }

      await Directorio.delete(id);
      res.json({ message: 'Contact deleted successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error' });
    }
  }
};

module.exports = directorioController;
