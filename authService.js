const express = require('express');
const router = express.Router();
const rewardController = require('../controllers/rewardController');

router.get('/reward', rewardController.getAllRewards);
router.post('/reward', rewardController.createReward); 
router.get('/reward/id/:id', rewardController.getRewardById); 
router.put('/reward/:id', rewardController.updateReward); 
router.delete('/reward/:id', rewardController.deleteReward); 

module.exports = router;