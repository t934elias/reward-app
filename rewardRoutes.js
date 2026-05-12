const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');

router.get('/activities', activityController.getAllActivities);
router.post('/activities', activityController.createActivity);
router.get('/activities/id/:id', activityController.getActivityById);
router.put('/activities/:id', activityController.updateActivity);
router.delete('/activities/:id', activityController.deleteActivity);

module.exports = router;
