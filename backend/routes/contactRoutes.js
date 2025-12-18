const express = require('express');
const contactController = require('../controllers/contactController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', contactController.submitContact);
router.get('/', authMiddleware, adminMiddleware, contactController.getContacts);
router.get('/:id', authMiddleware, adminMiddleware, contactController.getContactById);
router.put('/:id', authMiddleware, adminMiddleware, contactController.updateContact);
router.delete('/:id', authMiddleware, adminMiddleware, contactController.deleteContact);

module.exports = router;
