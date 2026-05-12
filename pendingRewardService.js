const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.get('/students', studentController.getAllStudents);
router.post('/students', studentController.createStudent);
router.get('/students/id/:id', studentController.getStudentById);
router.put('/students/:id', studentController.updateStudent);
router.delete('/students/:id', studentController.deleteStudent);
router.get('/students/top', studentController.getTopStudentByPoints);
router.get('/students/stats', studentController.getStudentStats);

module.exports = router;
