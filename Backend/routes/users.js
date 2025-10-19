const express = require('express');
const { body } = require('express-validator');
const userController = require('../controllers/userController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, adminAuth, userController.getAllUsers);

router.put(
  '/:id/role',
  [
    auth,
    adminAuth,
    body('role').isIn(['admin', 'user']).withMessage('Role must be either admin or user')
  ],
  userController.updateUserRole
);

module.exports = router;
