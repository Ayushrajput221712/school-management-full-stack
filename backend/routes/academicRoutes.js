const express = require('express');
const academicController = require('../controllers/academicController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, adminMiddleware, academicController.createAcademic);
router.get('/', academicController.getAcademics);
router.get('/:id', academicController.getAcademicById);
router.put('/:id', authMiddleware, adminMiddleware, academicController.updateAcademic);
router.delete('/:id', authMiddleware, adminMiddleware, academicController.deleteAcademic);

module.exports = router;
