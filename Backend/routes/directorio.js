const express = require('express');
const { body } = require('express-validator');
const directorioController = require('../controllers/directorioController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/my-contacts', auth, directorioController.getMyContacts);

router.post(
  '/',
  [
    auth,
    body('nombre').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please include a valid email'),
    body('sexo').isIn(['Masculino', 'Femenino', 'Otro']).withMessage('Invalid gender')
  ],
  directorioController.createContact
);

router.put(
  '/:id',
  [
    auth,
    body('nombre').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please include a valid email'),
    body('sexo').isIn(['Masculino', 'Femenino', 'Otro']).withMessage('Invalid gender')
  ],
  directorioController.updateContact
);

router.delete('/:id', auth, directorioController.deleteContact);

module.exports = router;
