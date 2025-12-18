const express = require('express');
const admissionController = require('../controllers/admissionController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', admissionController.submitAdmission);
router.get('/', authMiddleware, adminMiddleware, admissionController.getAdmissions);
router.get('/:id', authMiddleware, adminMiddleware, admissionController.getAdmissionById);
router.put('/:id', authMiddleware, adminMiddleware, admissionController.updateAdmission);
router.delete('/:id', authMiddleware, adminMiddleware, admissionController.deleteAdmission);

module.exports = router;
