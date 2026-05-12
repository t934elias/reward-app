const express = require('express');
const router = express.Router();
const levelController = require('../controllers/levelController');

router.get('/levels', levelController.getAllLevels);
router.post('/levels', levelController.createLevel); 
router.get('/levels/id/:id', levelController.getLevelById); 
router.put('/levels/:id', levelController.updateLevel); 
router.delete('/levels/:id', levelController.deleteLevel); 

module.exports = router;
